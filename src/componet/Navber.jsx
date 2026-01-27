import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import Button from './Button';
import { AuthContext } from '../contexApi/AuthContext';


const Navber = () => {
    const { user, handelSignOut } = use(AuthContext);
    const handelOut = () => {
        console.log('dsds')
        handelSignOut()
            .then(() => {

            }).catch(erorr => {
                console.log(erorr)
            })
    }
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
                {
                    user ? <>
                        <div className="flex gap-2 mr-2">
                            <img
                                className='w-14 h-14 rounded-full'
                                src={user.photoURL} alt="" />
                            <button onClick={handelOut}>
                                <a className="relative rounded px-5 py-2.5 overflow-hidden group bg-green-500 font-bold  hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 text-white hover:ring-2 hover:ring-offset-2 hover:ring-green-400 transition-all ease-out duration-300">
                                    <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
                                    <span className="relative">SignOut</span>
                                </a>
                            </button>

                        </div>
                    </> : <>
                        <div className="flex gap-2    ">
                            <button>
                                <Link to='/login'>
                                    <a className="relative rounded px-5 py-2.5 overflow-hidden group border-2 bg-[#404040] font-bold border-green-500 relative hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 text-white hover:ring-2 hover:ring-offset-2 hover:ring-green-400 transition-all ease-out duration-300">
                                        <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
                                        <span className="relative">Login</span>
                                    </a>
                                </Link>
                            </button>
                            <button  >
                                <Link to='/register'>
                                    <a className="relative    font-bold rounded px-5 py-2.5 overflow-hidden border-2 border-green-500 group font-bold bg-green-500   hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 text-white hover:ring-2 hover:ring-offset-2 hover:ring-green-400 transition-all ease-out duration-300">
                                        <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
                                        <span className="relative">Register</span>
                                    </a>
                                </Link>
                            </button>
                        </div>
                    </>
                }

            </div>
        </div>
    );
};

export default Navber;