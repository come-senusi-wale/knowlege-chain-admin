import axios from "axios"
export const baseURL = `http://localhost:8000`
// export const baseURL = `https://api.bmdao.xyz/api`

export const axiosInstance = () => {
    const token = typeof window !== "undefined" && localStorage.getItem("adminToken");
    return axios.create({
        baseURL: baseURL,
        headers: {
            Authorization: !!token ? `Bearer ${token}` : "",
        }
    })
};