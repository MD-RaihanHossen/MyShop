import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import AuthContext from "./AuthContext";
import auth from "../firebase";


const AuthProvider = ({children}) => {


    //create a account here
    const signup = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }

    //log in here 
    const login = (email, password) =>{
        return signInWithEmailAndPassword(auth, email, password);
    }



    const authInfo = {
        login,
        signup, 
    }

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;