"use client" // solo funciona al lado del cliente

import { LoginResponse } from "@/services/utils/types";
import { createContext, useContext, useEffect, useState} from "react";

//generar la interfaz del contexto
type AuthContextType = {
    // state to manage authentication
    isAuth: boolean | null;
    user: IUser | null;
    token: string | null;

    //actions to manage authentication
    saveUserData: (data: any) => void;
    resetUserData:()=> void;
};
const AUTH_KEY = "authData";

//generar el contexto
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider =({children}:{children:React.ReactNode}) => {
    const [isAuth, setIsAuth] = useState<boolean | null>(null);
    const [user, setUser] = useState<IUser | null>(null);
    const [token, setToken] = useState<string | null>(null);

    // Actions
    const saveUserData = (data:LoginResponse) => {
        setUser(data.user);
        setToken(data.token),
        setIsAuth(true);
        //guardar los datos del contexto en el local storage
        localStorage.setItem(
            AUTH_KEY,
            JSON.stringify(data)
        );
    };

    const resetUserData = () => {
        setUser(null);
        setToken(null);
        setIsAuth(false);


        //ELIMINAR los datos del contexto desde el local storage
        localStorage.removeItem(AUTH_KEY);
    }

    //restaurar los datos del contexto desde el local estorage
    useEffect(() => {
        const storage = JSON.parse(localStorage.getItem
            (AUTH_KEY) || "{}"); //se obtine el objeto js guardado en nuestro local storage
        
        if(storage === undefined || !Object.keys(storage)?.length) {
            setIsAuth(false);
            setToken("");
            return;
        }
        const storageType = storage as any;

        setUser(storage?.user);
        setIsAuth(storage?.login);
        setToken(storageType?.token);
    }, []);
    

    return (
    <AuthContext.Provider value={{ isAuth, user, token, saveUserData, resetUserData }}>
        {children}
        </AuthContext.Provider>
    )
};

//custom hook
export const useAuthContext = () => {
    const context = useContext(AuthContext)

    if (!context){
        throw new Error ("useAuthContext debe usarse dentro de un AuthProvider");
    }

    return context;
};