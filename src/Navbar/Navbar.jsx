import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import logo from "../assets/img/logo.png"
import Button from "../Button/Button"
import { Dropdown } from '../Svg/Svg';

const navLinkarr = [
    {
    lable: "Home",
    redirectLink:"/" 
},
    {
    lable: "Freelancing",
    redirectLink:"/freelancing" 

},
    {
    lable: "Services",
    redirectLink:"/services" ,
    sublinkarr: [
        {
            lable: "Mobile servicas",
            redirextLink: "/services/moblie-services"
        },
        {
            lable: "In shop repiear",
            redirectLink: "/services/in-shop-repiear"
        },
        {
            lable:"Paint and body",
            redirectLink: "/services/paint-and-body"
        }
    ]
},
    {
    lable: "About Us",
    redirectLink:"/about-us" 

},
    {
    lable: "Blog",
    redirectLink:"/blog" 

},
    {
    lable: "Contact",
    redirectLink:"/contact" 

},

]

const Navbar = () => {

    const [acktive, setacktive] = useState([])
    console.log(acktive);
    

  return (
    <div>
        <nav className=' w-full h-auto py-3 px-7 bg-gray-200'>
            <div className='flex flex-row justify-between items-center'>
                <Link to={"/"}>
                <img className='max-h-[47px] max-w-[119px] object-cover' src={logo} alt=" not found" />
                </Link>
                <ul className='flex flex-row items-center gap-x-6.5'>
                    { navLinkarr.map((navlink, idx)=>{
                        return (
                            <li onClick={(e)=>{
                                e.stopPropagation(); 
                             setacktive(navlink);
                             }} className='relative' key={idx}>
                                <NavLink to={navlink.redirectLink} className='relative' >
                                    {navlink.lable}
                                </NavLink>
                                {
                                    navlink?.sublinkarr?.length > 0 &&(
                                          <div onClick={()=>{
                                            setacktive(navlink);
                                          }} className=' absolute top-0 right-0 mr-[-25px] cursor-pointer ml-2'>
                                    <Dropdown/>
                                </div>
                                    )
                                }
                                {
                                    acktive?.lable === navlink.lable && navlink?.sublinkarr?.length > 0 &&(
                                        <div className='py-4.4 mt-3 shadow-2xl w-[179px] rounded-[28px] absolute h-auto items-center justify-center   bg-white py-3 px-[18px]'>
                                            <ul className='flex flex-col w-full gap-5 justify-center items-center text-center '>
                                                {
                                                    acktive?.sublinkarr.map((sublink, idx)=>{
                                                        return (
                                                            <li className='w-full flex flex-col gap-10' key={idx}>
                                                                <NavLink to={sublink?.redirectLink}  className='block w-full gap-10'>
                                                                    {sublink?.lable}
                                                                </NavLink>

                                                            </li>
                                                        )
                                                    })
                                                }

                                            </ul>
                                        </div>
                                    )
                                }
                            </li>
                        )
                    })

                    }

                </ul>

             <Button  txt="Book Appointment" />

            </div>

        </nav>
    </div>
  )
}

export default Navbar