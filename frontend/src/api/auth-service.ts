import { client } from "./client";
import type { LoginData, LoginResponse, RegisterData, User } from "../types/user";
export async function register(data: RegisterData) {
  return (await client.post<User>("/auth/register", data)).data;
}
export async function login(data: LoginData) {
  return (await client.post<LoginResponse>("/auth/login", data)).data;
}
export async function getCurrentUser(signal?: AbortSignal) {
  return (await client.get<User>("/auth/me", { signal })).data;
}
