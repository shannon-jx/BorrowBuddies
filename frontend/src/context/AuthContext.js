import React, { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {
        const storedUserData = localStorage.getItem("user");
        return storedUserData ? JSON.parse(storedUserData) : null;
    });

    const login = (user) => {
        setUser(user.user);
        localStorage.setItem("user", JSON.stringify(user.user));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    useEffect(() => {
        console.log("Current User:", user);
    }, [user]);

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
