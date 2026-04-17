# create-frontend-files.ps1
$basePath = "C:\Users\HP\desktop\projects\task-manager\frontend\src"

# Create directories
New-Item -ItemType Directory -Force -Path "$basePath\services"
New-Item -ItemType Directory -Force -Path "$basePath\context"
New-Item -ItemType Directory -Force -Path "$basePath\components"

Write-Host "Creating service files..." -ForegroundColor Yellow

# api.js
@"
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      const message = error.response.data?.message || 'An error occurred';
      if (error.response.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      throw new Error(message);
    } else if (error.request) {
      throw new Error('No response from server');
    } else {
      throw new Error(error.message || 'Request failed');
    }
  }
);

export default api;
"@ | Out-File -FilePath "$basePath\services\api.js" -Encoding UTF8

# authService.js
@"
import api from './api';

const authService = {
  async register(name, email, password) {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  },
  async login(email, password) {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  async getProfile() {
    const response = await api.get('/auth/me');
    return response.data;
  }
};

export default authService;
"@ | Out-File -FilePath "$basePath\services\authService.js" -Encoding UTF8

# taskService.js
@"
import api from './api';

const taskService = {
  async getTasks(params = {}) {
    const response = await api.get('/tasks', { params });
    return response.data;
  },
  async createTask(taskData) {
    const response = await api.post('/tasks', taskData);
    return response.data;
  },
  async updateTask(id, taskData) {
    const response = await api.put(`/tasks/${id}`, taskData);
    return response.data;
  },
  async deleteTask(id) {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  }
};

export default taskService;
"@ | Out-File -FilePath "$basePath\services\taskService.js" -Encoding UTF8

Write-Host "✅ All service files created!" -ForegroundColor Green
Write-Host "Please restart the frontend server" -ForegroundColor Cyan