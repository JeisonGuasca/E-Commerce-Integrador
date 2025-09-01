
import React, { FC } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    label?: string;
}

const Button: FC<ButtonProps> = ({label = "soy un boton", ...props}) => {
    return(
        <button {...props}>{label}</button>
    )
}
export default Button;