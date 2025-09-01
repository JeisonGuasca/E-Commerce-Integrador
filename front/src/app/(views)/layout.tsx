// este layout es dondo se comparte todas la carpetas de views

import Container from "@/components/layout/container";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar/navbar";
import React, { FC } from "react";

interface layoutMainViewsProps {
    children: React.ReactNode;
}

const layoutMainViews: FC<layoutMainViewsProps> = ({children}) => {
    return( 
    <>
        <Navbar/> 
        <Container>
            {children}
        </Container>
        <Footer/>
    </>
    )
};
export default layoutMainViews;