export const hasPermission = (userRoles, requiredRole) => {
    if (!userRoles) return false;
    return userRoles.includes(requiredRole);
};