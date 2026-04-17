import React from 'react';
import { format } from 'date-fns';
import './TaskItem.css';

const TaskItem = ({ task, onEdit, onDelete, onStatusChange }) => {
  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return '';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed': return 'status-completed';
      case 'in-progress': return 'status-progress';
      case 'pending': return 'status-pending';
      default: return '';
    }
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';

  return (
    <div className={`task-item ${getStatusClass(task.status)}`}>
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <div className="task-badges">
          <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
            {task.priority}
          </span>
          <span className={`status-badge ${getStatusClass(task.status)}`}>
            {task.status.replace('-', ' ')}
          </span>
        </div>
      </div>
      
      <p className="task-description">{task.description}</p>
      
      <div className="task-meta">
        {task.dueDate && (
          <span className={`due-date ${isOverdue ? 'overdue' : ''}`}>
            📅 Due: {format(new Date(task.dueDate), 'MMM dd, yyyy')}
            {isOverdue && ' (Overdue)'}
          </span>
        )}
        <span className="created-date">
          Created: {format(new Date(task.createdAt), 'MMM dd, yyyy')}
        </span>
      </div>
      
      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="status-select"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        
        <button onClick={onEdit} className="btn-icon" title="Edit task">
          ✏️
        </button>
        
        <button onClick={onDelete} className="btn-icon delete" title="Delete task">
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TaskItem;