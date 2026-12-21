import {
    createContext,
    useContext,
    useState
} from "react";

import {
    loginUser,
    registerUser
} from "../services/authService";

import {
    setAccessToken
} from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const login = async (data) => {

        const response = await loginUser(data);

        if (!response.token) {
            throw new Error("Login token not received");
        }

        const authenticatedUser = {

            id: response.id,

            name: response.name,

            email: response.email,

            role: response.role,

            token: response.token

        };

        setAccessToken(response.token);

        setUser(authenticatedUser);

        return authenticatedUser;
    };

    const register = async (data) => {

        return await registerUser(data);
    };

    const logout = () => {

        setAccessToken(null);

        setUser(null);
    };

    return (

        <AuthContext.Provider
            value={{
                user,
                login,
                register,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>

    );
}

export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}