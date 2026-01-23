import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../Firebase/firebase';

const Authprovaider = ({ children }) => {
    const [user, setUser] = useState(null);
    console.log(user)
    const handelaSignUp = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }
    const handelsignin = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }
    const handelSignOut = () => {
        signOut(auth)
    }
    useEffect(() => {
        const onscript = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
        })
        return () => {
            onscript()
        }
    }, [])

    const userIfo = {
        user,
        setUser,
        handelaSignUp,
        handelsignin,
        handelSignOut,
    }
    return (
        <AuthContext.Provider value={userIfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default Authprovaider;