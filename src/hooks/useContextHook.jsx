import { useContext } from "react";
import AuthContext from "../context/AuthContext";


const useContextHook = () => {
    const useAuthContext = useContext(AuthContext)
    return useAuthContext;
};

export default useContextHook;