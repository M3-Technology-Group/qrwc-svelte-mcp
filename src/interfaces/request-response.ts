export interface RequestResponse<T> {
    success: boolean;
    error?: string;
    data?: T;
}