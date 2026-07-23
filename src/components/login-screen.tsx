"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { firebaseConfigured } from "@/lib/firebase";
import { MessageSquare, Sparkles, Shield, Zap } from "lucide-react";

export function LoginScreen() {
  const { enterAnonymous, enterDemo, setDisplayName, displayName } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) return;
    setIsLoading(true);
    setError("");
    try {
      if (firebaseConfigured) {
        await enterAnonymous(displayName.trim());
      } else {
        enterDemo(displayName.trim());
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Login failed";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-6">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[36rem] w-[36rem] rounded-full bg-primary/20 blur-[8rem]" />
      </div>

      <div className="z-10 w-full max-w-md">
        <div className="glass rounded-3xl p-8 shadow-2xl">
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="gradient-primary mb-4 flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg">
              <MessageSquare className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight gradient-text">
              Aura Chat
            </h1>
            <p className="mt-2 text-sm text-muted">
              Real-time messaging powered by Firebase & Cloudflare edge.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-medium text-secondary-foreground"
              >
                Your name
              </label>
              <input
                id="name"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g. Alex, Sara"
                className="w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none transition focus:ring-2 focus:ring-ring"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !displayName.trim()}
              className="gradient-primary flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white shadow-lg transition hover:opacity-90 disabled:opacity-50"
            >
              {isLoading ? "Connecting…" : "Start Messaging"}
              <Sparkles className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center rounded-xl bg-secondary p-3 text-center">
              <Zap className="mb-1 h-5 w-5 text-primary" />
              <span className="text-[10px] text-muted">Instant</span>
            </div>
            <div className="flex flex-col items-center rounded-xl bg-secondary p-3 text-center">
              <Shield className="mb-1 h-5 w-5 text-primary" />
              <span className="text-[10px] text-muted">Secure</span>
            </div>
            <div className="flex flex-col items-center rounded-xl bg-secondary p-3 text-center">
              <Sparkles className="mb-1 h-5 w-5 text-primary" />
              <span className="text-[10px] text-muted">Modern</span>
            </div>
          </div>

          {!firebaseConfigured && (
            <p className="mt-4 text-center text-xs text-muted">
              Firebase not configured — running in demo mode.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
