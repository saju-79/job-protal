import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../Firebase/firebase';
import Loding from './Loding';

const Authprovaider = ({ children }) => {
    const [user, setUser] = useState(null);
    const[loding , setLoding] = useState(true);
    console.log(user)
    
    const handelaSignUp = (email, password) => {
        setLoding(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }
    const handelsignin = (email, password) => {
        setLoding(true)
        return signInWithEmailAndPassword(auth, email, password)
    }
    const handelSignOut = () => {
        setLoding(true)
        signOut(auth)
    }
    useEffect(() => {
        const onscript = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
            setLoding(false)
        })
        return () => {
            onscript()
        }
    }, [])

    const userIfo = {
        user,
        loding,
        setUser,
        handelaSignUp,
        handelsignin,
        handelSignOut,
    }
     if (loding) {
        return <Loding></Loding>
     }
    return (
        <AuthContext.Provider value={userIfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default Authprovaider;