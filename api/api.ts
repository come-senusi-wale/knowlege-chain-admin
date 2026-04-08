import { axiosInstance } from "./axios";
import { IAddQuestion, IPagination, ILogin, ISearch, IMessageSingleUser, IMessageAllUser, ISpreadSheetId, IUserId, IUpdatePrice } from "./interface";

export const Login = (body: ILogin) => {
    return axiosInstance().post("/admin/login", body);
}

export const AddTestQuestion = (body: IAddQuestion) => {
    return axiosInstance().post("/admin/add-test", body);
}

export const GetTestQuestion = (query: IPagination) => {
    return axiosInstance().get(`/admin/tests?page=${query.page}&limit=${query.limit}`);
}

export const GetAllUserDetail = (query: IPagination, search: ISearch) => {
    return axiosInstance().get(`/admin/users?page=${query.page}&limit=${query.limit}&search=${search.search}`);
}

export const GetAllDebtedUserDetail = (query: IPagination, search: ISearch) => {
    return axiosInstance().get(`/admin/users?page=${query.page}&limit=${query.limit}&search=${search.search}`);
}

export const MessageSingleUser = (body: IMessageSingleUser) => {
    return axiosInstance().post("/admin/message-user", body);
}

export const MessageAllUser = (body: IMessageAllUser) => {
    return axiosInstance().post("/admin/message-users", body);
}

export const GetResultDetail = (query: IPagination, spreadsheet: ISpreadSheetId) => {
    return axiosInstance().get(`/admin/test/result?page=${query.page}&limit=${query.limit}&spreadsheetsId=${spreadsheet.spreadsheetId}`);
}

export const GetSingleUserDetail = (query: IUserId) => {
    return axiosInstance().get(`/admin/user?userId=${query.userId}`);
}

export const UpdatePrice = (body: IUpdatePrice) => {
    return axiosInstance().post("/admin/change-amount", body);
}