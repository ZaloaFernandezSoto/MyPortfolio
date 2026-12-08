// Authentication state shared by the whole application.
import { createContext, useContext, useState } from "react";
import { api } from "./api.js";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => JSON.parse(localStorage.getItem("session") || "null"));

  const signin = async (credentials) => {
    const { token, user } = await api("/auth/signin", "POST", credentials);
    localStorage.setItem("session", JSON.stringify({ token, user }));
    setSession({ token, user });
  };
  const signout = async () => {
    await api("/auth/signout").catch(() => {});
    localStorage.removeItem("session");
    setSession(null);
  };

  const value = { user: session?.user, isAdmin: session?.user.role === "admin", signin, signout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
