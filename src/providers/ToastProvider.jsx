import React, { createContext, useState } from "react";

export const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);
    const addToast = (toast) => setToasts((prev) => [...prev, toast]);
    const deleteToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

    return (
        <ToastContext.Provider value={{ toasts, addToast, deleteToast }}>
            {children}
        </ToastContext.Provider>
    );
};