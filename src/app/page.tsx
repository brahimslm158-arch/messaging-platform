"use client";

import { AuthProvider } from "@/lib/auth-context";
import { ThemeProvider } from "@/components/theme-provider";
import { LoginScreen } from "@/components/login-screen";
import { ChatLayout } from "@/components/chat-layout";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

function AppShell() {
  const { user, loading, demo } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user && !demo) {
    return <LoginScreen />;
  }

  return <ChatLayout />;
}

export default function Home() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ThemeProvider>
  );
}
