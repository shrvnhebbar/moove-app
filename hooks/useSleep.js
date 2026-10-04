import { useEffect, useState, useCallback } from "react";
import { doc, onSnapshot, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

// One document per user per day: users/{uid}/sleepLogs/{yyyy-mm-dd} -> { hours }.
// `dayKey` is "yyyy-mm-dd". `hours` is null until something is logged for that day;
// `loaded` is false until the first read for the current day has arrived.
export function useSleep(dayKey) {
  const { user } = useAuth();
  const [hours, setHours] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!user) return;
    setHours(null);
    setLoaded(false);
    const unsub = onSnapshot(doc(db, "users", user.uid, "sleepLogs", dayKey), (snap) => {
      setHours(snap.exists() ? snap.data().hours ?? null : null);
      setLoaded(true);
    });
    return unsub;
  }, [user, dayKey]);

  const saveHours = useCallback(
    async (value) => {
      if (!user) return;
      await setDoc(
        doc(db, "users", user.uid, "sleepLogs", dayKey),
        { hours: value, updatedAt: serverTimestamp() },
        { merge: true }
      );
    },
    [user, dayKey]
  );

  return { hours, loaded, saveHours };
}
