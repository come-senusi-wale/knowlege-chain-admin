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

export interface ISearch {
    search: string;
}

export interface IMessageSingleUser {
    userId: string;
    message: string;
    subject: string;
}


export interface IMessageAllUser {
    message: string;
    subject: string;
}

export interface ISpreadSheetId {
    spreadsheetId: string;
}

export interface IUserId {
    userId: string;
}

export interface IUpdatePrice {
    amount: number;
}