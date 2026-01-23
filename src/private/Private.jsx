import React, { use } from 'react';
import { Navigate } from 'react-router';
import { AuthContext } from '../contexApi/AuthContext';

const Private = (children) => {
    const {user} = use(AuthContext)
    if (!user) {
        <Navigate state={location.pathname} to='/login'></Navigate>
    }
    return children  
};

export default Private;