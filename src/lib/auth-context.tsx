"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInAnonymously,
  updateProfile,
  User,
} from "firebase/auth";
import { auth, firebaseConfigured } from "./firebase";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  demo: boolean;
  displayName: string;
  setDisplayName: (name: string) => void;
  enterDemo: (name: string) => void;
  enterAnonymous: (name: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(firebaseConfigured);
  const [demo, setDemo] = useState(false);
  const [displayName, setDisplayName] = useState("");

  useEffect(() => {
    if (!firebaseConfigured || !auth) {
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u?.displayName) setDisplayName(u.displayName);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const enterDemo = (name: string) => {
    setDisplayName(name || "Guest");
    setDemo(true);
    setUser(null);
  };

  const enterAnonymous = async (name: string) => {
    if (!firebaseConfigured || !auth) {
      enterDemo(name);
      return;
    }
    const result = await signInAnonymously(auth);
    if (name && result.user) {
      await updateProfile(result.user, { displayName: name });
    }
    setDisplayName(name || result.user?.displayName || "Guest");
    setDemo(false);
  };

  const signOut = async () => {
    if (firebaseConfigured && auth && user) {
      const { signOut: so } = await import("firebase/auth");
      await so(auth);
    }
    setDemo(false);
    setUser(null);
    setDisplayName("");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        demo,
        displayName,
        setDisplayName,
        enterDemo,
        enterAnonymous,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
