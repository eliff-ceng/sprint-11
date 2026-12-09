export type User = { _id: string; name: string; email: string };
export type LoginData = { email: string; password: string };
export type RegisterData = LoginData & { name: string };
export type LoginResponse = { token: string; user: User };
