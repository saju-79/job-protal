import React, { useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../Firebase/firebase';

const Authprovaider = ({ children }) => {
    const [user, setUser] = useState(null);
    const handelaSignUp = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }
    const handelsignin = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }
    const userIfo = {
        user,
        setUser,
        handelaSignUp,
        handelsignin,
    }
    return (
        <AuthContext.Provider value={userIfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default Authprovaider;