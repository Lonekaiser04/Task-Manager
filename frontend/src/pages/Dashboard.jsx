import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import AdminPanel from '../components/AdminPanel';
import taskService from '../services/taskservice';
import toast from 'react-hot-toast';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout, isAdmin } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('myTasks'); // 'myTasks' or 'admin'
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: ''
  });
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const response = await taskService.getTasks(filters);
      
      if (response && response.data) {
        setTasks(response.data.tasks || []);
        setStats(response.data.stats || { total: 0, pending: 0, inProgress: 0, completed: 0 });
      }
    } catch (error) {
      console.error('Fetch tasks error:', error);
      toast.error(error.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateTask = async (taskData) => {
    try {
      const response = await taskService.createTask(taskData);
      
      if (response && response.success) {
        toast.success(response.message || 'Task created successfully');
        fetchTasks();
      } else {
        toast.error(response.message || 'Failed to create task');
      }
    } catch (error) {
      console.error('Create task error:', error);
      toast.error(error.message || 'Failed to create task');
    }
  };

  const handleUpdateTask = async (id, taskData) => {
    try {
      const response = await taskService.updateTask(id, taskData);
      
      if (response && response.success) {
        toast.success(response.message || 'Task updated successfully');
        setEditingTask(null);
        fetchTasks();
      } else {
        toast.error(response.message || 'Failed to update task');
      }
    } catch (error) {
      console.error('Update task error:', error);
      toast.error(error.message || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }
    
    try {
      const response = await taskService.deleteTask(id);
      
      if (response && response.success) {
        toast.success(response.message || 'Task deleted successfully');
        fetchTasks();
      } else {
        toast.error(response.message || 'Failed to delete task');
      }
    } catch (error) {
      console.error('Delete task error:', error);
      toast.error(error.message || 'Failed to delete task');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const response = await taskService.updateTask(id, { status });
      
      if (response && response.success) {
        toast.success('Task status updated');
        fetchTasks();
      }
    } catch (error) {
      console.error('Status change error:', error);
      toast.error('Failed to update task status');
    }
  };

  return (
    <div className="dashboard">
      <Navbar user={user} onLogout={logout} />
      
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Welcome back, {user?.name}!</h1>
          <p>
            {isAdmin ? 'Administrator Dashboard - Manage all tasks and users' : 'Manage your tasks efficiently'}
          </p>
        </div>
        
        {/* Admin Tabs */}
        {isAdmin && (
          <div className="admin-tabs">
            <button 
              className={`tab-btn ${activeTab === 'myTasks' ? 'active' : ''}`}
              onClick={() => setActiveTab('myTasks')}
            >
              📋 My Tasks
            </button>
            <button 
              className={`tab-btn ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => setActiveTab('admin')}
            >
              👑 Admin Panel
            </button>
          </div>
        )}
        
        {activeTab === 'myTasks' ? (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Tasks</h3>
                <p className="stat-value">{stats.total || 0}</p>
              </div>
              <div className="stat-card pending">
                <h3>Pending</h3>
                <p className="stat-value">{stats.pending || 0}</p>
              </div>
              <div className="stat-card in-progress">
                <h3>In Progress</h3>
                <p className="stat-value">{stats.inProgress || 0}</p>
              </div>
              <div className="stat-card completed">
                <h3>Completed</h3>
                <p className="stat-value">{stats.completed || 0}</p>
              </div>
            </div>
            
            <div className="dashboard-main">
              <div className="task-form-section">
                <TaskForm 
                  onSubmit={editingTask ? 
                    (data) => handleUpdateTask(editingTask._id, data) : 
                    handleCreateTask
                  }
                  initialData={editingTask}
                  onCancel={() => setEditingTask(null)}
                />
              </div>
              
              <div className="task-list-section">
                <div className="filters">
                  <input
                    type="text"
                    placeholder="🔍 Search tasks..."
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    className="search-input"
                  />
                  
                  <select
                    value={filters.status}
                    onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                    className="filter-select"
                  >
                    <option value="">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  
                  <select
                    value={filters.priority}
                    onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
                    className="filter-select"
                  >
                    <option value="">All Priority</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                
                {loading ? (
                  <div className="loading-container">
                    <div className="loading-spinner"></div>
                  </div>
                ) : (
                  <TaskList 
                    tasks={tasks}
                    onEdit={setEditingTask}
                    onDelete={handleDeleteTask}
                    onStatusChange={handleStatusChange}
                  />
                )}
              </div>
            </div>
          </>
        ) : (
          <AdminPanel />
        )}
      </div>
    </div>
  );
};

export default Dashboard;