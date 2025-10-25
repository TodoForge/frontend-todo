// API Endpoints
export const API_ENDPOINTS = {
  // Auth Service
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    PROFILE: '/auth/profile',
  },
  
  // Todo Service
  TODOS: {
    BASE: '/todos',
    LISTS: '/todos/lists',
    ALARMS: '/todos/alarms',
    NOTIFICATIONS: '/todos/notifications',
  },
};

// App Constants
export const APP_CONSTANTS = {
  APP_NAME: 'Todo Management System',
  VERSION: '1.0.0',
  TOKEN_KEY: 'todo_auth_token',
  REFRESH_TOKEN_KEY: 'todo_refresh_token',
};

// Todo Status
export const TODO_STATUS = {
  PENDING: 'PENDING',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
};

// Todo Priority
export const TODO_PRIORITY = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  URGENT: 'URGENT',
};

// Alarm Types
export const ALARM_TYPES = {
  EMAIL: 'EMAIL',
  SMS: 'SMS',
  PUSH: 'PUSH',
  IN_APP: 'IN_APP',
};

// Notification Types
export const NOTIFICATION_TYPES = {
  TODO_CREATED: 'TODO_CREATED',
  TODO_UPDATED: 'TODO_UPDATED',
  TODO_DELETED: 'TODO_DELETED',
  TODO_DUE: 'TODO_DUE',
  ALARM_TRIGGERED: 'ALARM_TRIGGERED',
};
