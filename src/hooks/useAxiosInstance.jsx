import axios from "axios";


const useAxiosInstance = axios.create({
    baseURL: 'http://localhost:3000/',
});

export default useAxiosInstance;