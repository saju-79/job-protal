import React from 'react';
import Navber from '../componet/Navber';
import { Outlet } from 'react-router';
import Footer from '../componet/Footer';

const Root = () => {
    return (
        <div>
            <Navber></Navber>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;