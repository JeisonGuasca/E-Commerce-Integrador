import React, { FC } from "react";

interface containerProps {
    children: React.ReactNode;
}
// px-4 sm:px-6 lg:px-8
const Container: FC<containerProps> = ({children}) => {
    return(
        <div className= "mx-auto max-w-6xl  min-h-[80vh]">
            {children}
        </div>
    )
}
export default Container;