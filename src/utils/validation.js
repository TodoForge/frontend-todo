export const isRequired = (value) => value !== null && value !== undefined && value !== '';

export const isEmail = (email) => /\S+@\S+\.\S+/.test(email);