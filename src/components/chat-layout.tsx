"use client";

import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { useTheme } from "@/components/theme-provider";
import { useMessages } from "@/hooks/use-messages";
import {
  Send,
  Menu,
  Moon,
  Sun,
  LogOut,
  Hash,
  Users,
  ChevronLeft,
  type LucideIcon,
} from "lucide-react";

const ROOMS: { id: string; name: string; icon: LucideIcon }[] = [
  { id: "general", name: "General", icon: Hash },
  { id: "random", name: "Random", icon: Users },
];

export function ChatLayout() {
  const { user, displayName, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [roomId, setRoomId] = useState("general");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, loading, sendMessage } = useMessages(roomId);
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeRoom = ROOMS.find((r) => r.id === roomId) || ROOMS[0];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    await sendMessage(input);
    setInput("");
  };

  const formatTime = (ts: number) =>
    new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ts));

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-20 w-72 transform glass border-r border-border transition-transform duration-300 md:static md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col p-5">
          <div className="mb-6 flex items-center gap-3">
            <div className="gradient-primary flex h-10 w-10 items-center justify-center rounded-xl">
              <Hash className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold gradient-text">Aura Chat</h2>
              <p className="text-xs text-muted">Edge messaging</p>
            </div>
          </div>

          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
            Channels
          </div>
          <nav className="space-y-2">
            {ROOMS.map((room) => {
              const Icon = room.icon;
              return (
                <button
                  key={room.id}
                  onClick={() => {
                    setRoomId(room.id);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    roomId === room.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {room.name}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-4">
            <div className="glass rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 font-bold text-primary">
                  {(displayName || user?.displayName || "G").charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {displayName || user?.displayName || "Guest"}
                  </p>
                  <p className="text-xs text-muted">
                    {user ? "Online" : "Demo mode"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-10 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main chat area */}
      <main className="flex flex-1 flex-col">
        {/* Header */}
        <header className="glass flex h-16 items-center justify-between border-b border-border px-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-muted hover:bg-secondary md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            {(() => {
              const RoomIcon = activeRoom.icon;
              return (
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary">
                  <RoomIcon className="h-4 w-4 text-primary" />
                </div>
              );
            })()}
            <div>
              <h3 className="font-semibold">{activeRoom.name}</h3>
              <p className="text-xs text-muted">Firebase + Cloudflare</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="rounded-lg p-2 text-muted transition hover:bg-secondary"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
            <button
              onClick={signOut}
              className="flex items-center gap-2 rounded-lg p-2 text-sm font-medium text-muted transition hover:bg-secondary"
            >
              <LogOut className="h-5 w-5" />
              <span className="hidden sm:inline">Leave</span>
            </button>
          </div>
        </header>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 scrollbar-thin"
        >
          <div className="mx-auto max-w-3xl space-y-4">
            {loading && (
              <div className="flex justify-center py-10">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              </div>
            )}

            {!loading && messages.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="gradient-primary mb-4 flex h-16 w-16 items-center justify-center rounded-2xl">
                  <ChevronLeft className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold">No messages yet</h3>
                <p className="text-sm text-muted">
                  Be the first to send a message in this channel.
                </p>
              </div>
            )}

            {messages.map((msg, index) => {
              const isMe = msg.uid === (user?.uid || `demo-${displayName}`);
              const showAvatar =
                index === 0 || messages[index - 1].uid !== msg.uid;
              return (
                <div
                  key={msg.id}
                  className={`flex w-full ${
                    isMe ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`flex max-w-[85%] gap-3 ${
                      isMe ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    {showAvatar && (
                      <div
                        className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full font-bold text-sm ${
                          isMe ? "bg-primary text-white" : "bg-secondary text-primary"
                        }`}
                      >
                        {msg.name.charAt(0)}
                      </div>
                    )}
                    {!showAvatar && <div className="w-9" />}
                    <div
                      className={`rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                        isMe
                          ? "gradient-primary text-white rounded-br-sm"
                          : "glass rounded-bl-sm"
                      }`}
                    >
                      {!isMe && showAvatar && (
                        <p className="mb-1 text-xs font-semibold text-primary">
                          {msg.name}
                        </p>
                      )}
                      <p className="leading-relaxed">{msg.text}</p>
                      <p
                        className={`mt-1 text-[10px] ${
                          isMe ? "text-white/70" : "text-muted"
                        }`}
                      >
                        {formatTime(msg.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Input */}
        <div className="glass border-t border-border p-4">
          <form onSubmit={handleSend} className="mx-auto flex max-w-3xl gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Message #${activeRoom.name.toLowerCase()}`}
              className="flex-1 rounded-xl border border-border bg-secondary px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-ring"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="gradient-primary flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-white shadow-lg transition hover:opacity-90 disabled:opacity-50"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
