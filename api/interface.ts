export interface ILogin {
    email: string;
    password: string;
}

export interface IAddQuestion {
    name: string;
    testUrl: string;
    spreadsheetUrl: string;
}

export interface IPagination {
    page: string;
    limit: string;
}