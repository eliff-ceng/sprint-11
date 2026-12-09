import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import axios from "axios";
import * as service from "../api/auth-service";
import { getErrorMessage } from "../api/client";
import type { LoginData, User } from "../types/user";

type AuthApi = { user: User | null; loading: boolean; error: string; login: (data: LoginData) => Promise<void>; logout: () => void };
const AuthContext = createContext<AuthApi | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem("token")));
  const [error, setError] = useState("");
  const sessionVersion = useRef(0);
  const loginVersion = useRef(0);
  const restoreController = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    const controller = new AbortController();
    restoreController.current = controller;
    const version = sessionVersion.current;
    const isCurrent = () => !controller.signal.aborted && sessionVersion.current === version;

    service.getCurrentUser(controller.signal).then((current) => {
      if (isCurrent()) setUser(current);
    }).catch((err: unknown) => {
      if (!isCurrent()) return;
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        localStorage.removeItem("token");
        setUser(null);
      } else {
        setError(getErrorMessage(err));
      }
    }).finally(() => {
      if (isCurrent()) setLoading(false);
      if (restoreController.current === controller) restoreController.current = null;
    });
    return () => {
      controller.abort();
      if (restoreController.current === controller) restoreController.current = null;
    };
  }, []);

  function invalidateRestore() {
    sessionVersion.current += 1;
    restoreController.current?.abort();
    restoreController.current = null;
  }

  async function login(data: LoginData) {
    const attempt = ++loginVersion.current;
    const result = await service.login(data);
    // Son giriş veya çıkış işleminden önceki yanıt oturumu değiştiremez.
    if (attempt !== loginVersion.current) throw new Error("Oturum işlemi iptal edildi.");
    invalidateRestore();
    localStorage.setItem("token", result.token);
    setUser(result.user);
    setLoading(false);
    setError("");
  }

  function logout() {
    loginVersion.current += 1;
    invalidateRestore();
    localStorage.removeItem("token");
    setUser(null);
    setLoading(false);
    setError("");
  }

  return <AuthContext.Provider value={{ user, loading, error, login, logout }}>{children}</AuthContext.Provider>;
}
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("AuthProvider gerekli.");
  return context;
}
