import { axiosInstance } from "./axios";
import { IAddQuestion, IPagination, ILogin } from "./interface";

export const Login = (body: ILogin) => {
    return axiosInstance().post("/admin/login", body);
}

export const AddTestQuestion = (body: IAddQuestion) => {
    return axiosInstance().post("/admin/add-test", body);
}

export const GetTestQuestion = (query: IPagination) => {
    return axiosInstance().get(`/admin/tests?page=${query.page}&limit=${query.limit}`);
}


export const GetAllUserDetail = (query: IPagination) => {
    return axiosInstance().get(`/admin/users?page=${query.page}&limit=${query.limit}`);
}