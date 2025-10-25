// Route paths
export const ROUTES = {
  // Public routes
  LOGIN: '/login',
  REGISTER: '/register',
  
  // Protected routes
  DASHBOARD: '/dashboard',
  TODOS: '/todos',
  TODO_LISTS: '/todo-lists',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  
  // Todo specific routes
  TODO_DETAIL: '/todos/:id',
  TODO_CREATE: '/todos/create',
  TODO_EDIT: '/todos/:id/edit',
  
  // Admin routes
  ADMIN: '/admin',
  USERS: '/admin/users',
  ANALYTICS: '/admin/analytics',
};

// Route groups
export const ROUTE_GROUPS = {
  PUBLIC: [ROUTES.LOGIN, ROUTES.REGISTER],
  PROTECTED: [
    ROUTES.DASHBOARD,
    ROUTES.TODOS,
    ROUTES.TODO_LISTS,
    ROUTES.PROFILE,
    ROUTES.SETTINGS,
  ],
  ADMIN: [ROUTES.ADMIN, ROUTES.USERS, ROUTES.ANALYTICS],
};
