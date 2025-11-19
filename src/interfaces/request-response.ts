export interface RequestResponse<T> {
    success: boolean;
    error?: string;
    textData?: string;
    data?: T;
}