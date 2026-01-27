import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../Firebase/firebase';
import Loding from './Loding';
import axios from 'axios';

const Authprovaider = ({ children }) => {
    const provider = new GoogleAuthProvider();
    const [user, setUser] = useState(null);
    const[loding , setLoding] = useState(true);
    // console.log(user)
    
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
    const LigonGoogle = ()=>{
                signInWithPopup(auth ,provider)
    }
    useEffect(() => {
        const onscript = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
            setLoding(false)
            // console.log(currentUser.email)
            if(currentUser.email){
                const userData = {email:currentUser?.email};
              
                axios.post('http://localhost:3000/jwt',userData)
                .then(res =>{
                    console.log(res.data)
                    const token = res.data.token;
                    console.log('asiiiiiiiiii',token)
                    // localStorage.setItem('token' , token)
                })
                .catch(eror=>{
                    console.log(eror)
                })

            }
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
        LigonGoogle,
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