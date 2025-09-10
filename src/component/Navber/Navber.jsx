import { useState } from "react";
import Link from "../Link/Link";
import {  AiOutlineMenu,AiOutlineClose } from "react-icons/ai";


const Navber = () => {
    const [open,setOpen]=useState(false)
    const routes = [
        { id: 1, path: "/", name: "Home" },
        { id: 2, path: "/about", name: "About" },
        { id: 3, path: "/services", name: "Services" },
        { id: 4, path: "/contact", name: "Contact" },
        { id: 5, path: "/profile", name: "Profile" }
    ];
    return (
       <nav className="m-10 text-black p-6 bg-yellow-200 ">
        <div className="text-2xl md:hidden" onClick={()=>setOpen(!open)}>
         {
            open === true ?  <AiOutlineClose /> :
          <AiOutlineMenu />
         }
        </div>
    <ul className={`md:flex absolute 
        ${open ? "top-24" : 'hidden'}
        md:static py-6  `} >
            {
                routes.map(routes => <Link key={routes.id} route={routes}></Link>)
            }
        </ul>
       </nav>
    );
};

export default Navber;