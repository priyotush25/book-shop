import { useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase";

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Register
    const createUser = async(name, email, password) =>{
        const result =  await createUserWithEmailAndPassword(auth, email, password);

        await updateProfile(result.user, {
            updateName: name
        })

        setUser({ ...result.user });
        return result;

    };

    // Login
    const loginUser = async(email, password) =>{
        return await signInWithEmailAndPassword(auth, email, password);
    };

    // logout
    const logout = () =>{
        return signOut(auth);
    };

    // Authentication observer
    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(
            auth,
            (currentUser)=>{
                setUser(currentUser);
                setLoading(false);
            }
        );

        return () => unsubscribe();

    },[])

    const authInfo = {
        user, 
        loading,
        createUser,
        loginUser,
        logout
    };
    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;