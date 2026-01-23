import React, { use } from 'react';
import { NavLink } from 'react-router';
import Button from './Button';
import { AuthContext } from '../contexApi/AuthContext';

const Navber = () => {
    const userinfo =  use(AuthContext)
    console.log(userinfo)
    const links = <>  
        <li className="  flex items-center px-4     ">
            <NavLink className={({ isActive }) => isActive ? ' shadow-none px-3 py-1     text-sm font-bold border-b-2 border-[#176AE590] text-[#176AE5] items-center   p-0 ' : ' text-center text-sm font-bold '} to='/'>Home</NavLink>
        </li>
        <li className="  flex items-center px-4     ">
            <NavLink className={({ isActive }) => isActive ? ' px-3 py-1  text--sm font-bold border-b-2 border-[#176AE590] text-[#176AE5] items-center  p-0' : 'text-center text-sm font-bold'} to='/jobs'>Jobs</NavLink>
        </li>

    </>
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost  lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <div className=" flex items-center">
                    <img className='w-5 h-10 md:w-10 md:h-15 lg:w-15 lg:h-20' src="/logo.png" alt="" />
                    <div className="flex flex-col">
                        <h1 className='lg:text-4xl md:text-2xl  text-xl  font-bold text-[#09982F]'>Job <span className='text-[#141414]'> Portal</span></h1>
                        <h1 className='text-xs md:text-xl  lg:text-xl font-bold text-[#14141450]'> Online Jobs Finder</h1>

                    </div>
                </div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 items-center">
                    {links}
                </ul>
            </div>
            <div className="navbar-end ">
                <Button value='SignOut'></Button>
                <div className="flex gap-2  hidden  ">
                    <Button value='Login'></Button>
                    <Button value='SignIn'></Button>
                </div>
            </div>
        </div>
    );
};

export default Navber;