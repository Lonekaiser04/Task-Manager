const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Task title is required'],
        trim: true,
        minlength: [3, 'Title must be at least 3 characters'],
        maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Task description is required'],
        trim: true,
        minlength: [5, 'Description must be at least 5 characters'],
        maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
        default: 'pending'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
    },
    dueDate: {
        type: Date,
        validate: {
            validator: function(value) {
                return !value || value >= new Date();
            },
            message: 'Due date must be in the future'
        }
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Task must belong to a user'],
        index: true
    },
    completedAt: {
        type: Date,
        default: null
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Compound index for efficient queries
taskSchema.index({ userId: 1, status: 1 });
taskSchema.index({ userId: 1, priority: 1 });
taskSchema.index({ dueDate: 1 });

// Pre-save middleware to set completedAt
taskSchema.pre('save', function(next) {
    if (this.isModified('status') && this.status === 'completed' && !this.completedAt) {
        this.completedAt = new Date();
    }
    if (this.isModified('status') && this.status !== 'completed') {
        this.completedAt = null;
    }
    next();
});

// Virtual for task URL
taskSchema.virtual('url').get(function() {
    return `/api/v1/tasks/${this._id}`;
});

// Instance method to check if task is overdue
taskSchema.methods.isOverdue = function() {
    return this.dueDate && this.dueDate < new Date() && this.status !== 'completed';
};

// Static method to get task statistics for a user
taskSchema.statics.getUserTaskStats = async function(userId) {
    const stats = await this.aggregate([
        { $match: { userId: new mongoose.Types.ObjectId(userId) } },
        { 
            $group: {
                _id: '$status',
                count: { $sum: 1 }
            }
        }
    ]);

    const result = {
        total: 0,
        pending: 0,
        inProgress: 0,
        completed: 0
    };

    stats.forEach(stat => {
        result.total += stat.count;
        if (stat._id === 'pending') result.pending = stat.count;
        if (stat._id === 'in-progress') result.inProgress = stat.count;
        if (stat._id === 'completed') result.completed = stat.count;
    });

    return result;
};

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;