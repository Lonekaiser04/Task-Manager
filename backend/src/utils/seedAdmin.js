const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../../.env') });

// User schema (simplified for seeding)
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String,
    isActive: Boolean
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

const seedAdmin = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Check if admin already exists
        const existingAdmin = await User.findOne({ email: 'adminkaiser@gmail.com' });
        
        if (existingAdmin) {
            console.log('⚠️ Admin user already exists');
            // Update admin password if needed
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);
            
            existingAdmin.password = hashedPassword;
            existingAdmin.role = 'admin';
            existingAdmin.isActive = true;
            await existingAdmin.save();
            
            console.log('✅ Admin password updated to: admin123');
        } else {
            // Create admin user
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);

            const admin = await User.create({
                name: 'Admin User',
                email: 'adminkaiser@gmail.com',
                password: hashedPassword,
                role: 'admin',
                isActive: true
            });

            console.log('✅ Admin user created successfully:');
            console.log('   Email: adminkaiser@gmail.com');
            console.log('   Password: admin123');
            console.log('   Role: admin');
        }

        // Also create a regular user for testing
        const existingUser = await User.findOne({ email: 'user@example.com' });
        
        if (!existingUser) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('user123', salt);

            await User.create({
                name: 'Test User',
                email: 'user@example.com',
                password: hashedPassword,
                role: 'user',
                isActive: true
            });

            console.log('✅ Test user created:');
            console.log('   Email: user@example.com');
            console.log('   Password: user123');
        }

        await mongoose.connection.close();
        console.log('✅ Database connection closed');
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Error seeding admin:', error);
        await mongoose.connection.close();
        process.exit(1);
    }
};

seedAdmin();