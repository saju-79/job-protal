import React from 'react';
import Navber from '../componet/Navber';
import { Outlet } from 'react-router';
import Footer from '../componet/Footer';

const Root = () => {
    return (
        <div className=''>
            <Navber></Navber>
            <div className="mx-auto w-11/12">  <Outlet></Outlet></div>
            <Footer></Footer>
        </div>
    );
};

export default Root;