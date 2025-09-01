"use client"
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { useAuthContext } from "@/context/authContext";
import { routes } from "@/routes";
import { postLogin } from "@/services/auth";
import { useRouter } from "next/navigation";
import React from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
import * as yup from 'yup';


const loginSchema = yup.object({
email: yup.string().required("El correo electrónico es obligatorio").required("El correo electrónico no es válido"),
password: yup.string().required().min(6, "La contraseña debe tener al menos 6 caracteres").required("La contraseña es obligatoria"),
});

const LoginForm =() =>{
    const {saveUserData} = useAuthContext();
    const router= useRouter();


const [formData, setFormData] = React.useState({
    email: "",  
    password: ""
    // email: "carlos.perez@example.com",
    // password: "Segura123!"
});
const [errors, setErrors] = React.useState<Record<string, string>>({});
const [loading, setLoading] = React.useState(false);
const [showPassword, setShowPassword] = React.useState(false);

//validaciones
const handleValidation = async () => {
    try { 
        await loginSchema.validate(formData, { abortEarly: false });
        console.log("Validación exitosa");      
    } catch (error) {
        if (error instanceof yup.ValidationError) {
            const newErrors: Record<string, string> = {};
            error.inner.forEach((curr) => {
                if (curr.path) {
                    newErrors[curr.path] = curr.message;
                }
            });
            setErrors(newErrors);

        }
    }
};


const handleShowPassword = () => {
    setShowPassword((prev) => !prev);
};

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ 
        ...prev, 
        [id]: value
    }));
};
const onsubmit = async(e: React.FormEvent<HTMLFormElement>) => {
    // Evita el comportamiento por defecto del formulario
    handleValidation();
    // Evita el comportamiento por defecto del formulario
    e.preventDefault();

    try {
        setLoading(true);
        const res = await postLogin(formData);

        if (res?.errors) {
        console.warn ("error", res);
        return toast.error("Error al iniciar sesión");
        }

        console.log("respuesta", res.data);
        toast.success(" Inició de sesión exitoso");

        //guardar los datos de usuario
        saveUserData(res.data);
        //guardar el token en localStorage o cookies

        // redireccionar a la pagina de inicio o dashboard
        setTimeout (()=>{
            router.push(routes.home)
        },2000)
        
    } catch (error:unknown) {
        toast.error("Error al iniciar sesión");
    } finally {
        setTimeout(() => {
            setLoading(false);
        }, 2000);
    }
};

    return (
        <form className="space-y-4 " onSubmit={onsubmit}>
        <Input
            label="Correo electrónico"
            id="email"
            type="text"
            placeholder="Ingresa tu correo electrónico"
            className="mb-4" 
            value={formData.email}
            onChange={handleChange}
            error={errors?.email}
        />

        <Input
            label="Contraseña"
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Ingresa tu contraseña"
            className="mb-4"
            value={formData.password}
            onChange={handleChange}
            children={<div onClick={handleShowPassword}>{showPassword ? <FaEyeSlash /> : <FaEye /> }
        
            </div>
        }
            error={errors?.password}
        />
        <button 
            disabled={loading}
            type="submit"
            className="w-full bg-secondary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
            Iniciar sesión
        </button>
    </form>
    )
}
export default LoginForm