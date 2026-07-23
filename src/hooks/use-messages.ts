"use client";

import { useEffect, useState, useCallback } from "react";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  serverTimestamp,
  limit,
} from "firebase/firestore";
import { db, firebaseConfigured } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";

export interface Message {
  id: string;
  text: string;
  uid: string;
  name: string;
  createdAt: number;
  roomId: string;
}

export function useMessages(roomId: string) {
  const { user, displayName } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(firebaseConfigured);

  useEffect(() => {
    if (!firebaseConfigured || !db) {
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    const q = query(
      collection(db, "rooms", roomId, "messages"),
      orderBy("createdAt", "asc"),
      limit(200)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs: Message[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          text: data.text || "",
          uid: data.uid || "",
          name: data.name || "Guest",
          createdAt: data.createdAt?.toMillis?.() || Date.now(),
          roomId: data.roomId || roomId,
        };
      });
      setMessages(msgs);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [roomId]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const name = displayName || user?.displayName || "Guest";
      const uid = user?.uid || `demo-${name}`;

      if (!firebaseConfigured || !db) {
        setMessages((prev) => [
          ...prev,
          {
            id: `local-${Date.now()}`,
            text: trimmed,
            uid,
            name,
            createdAt: Date.now(),
            roomId,
          },
        ]);
        return;
      }

      await addDoc(collection(db, "rooms", roomId, "messages"), {
        text: trimmed,
        uid,
        name,
        roomId,
        createdAt: serverTimestamp(),
      });
    },
    [roomId, displayName, user]
  );

  return { messages, loading, sendMessage };
}
