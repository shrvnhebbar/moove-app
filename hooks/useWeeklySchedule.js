import { useEffect, useState, useCallback } from "react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

export const SCHEDULE_DAYS = [
  { key: "mon", label: "Monday" },
  { key: "tue", label: "Tuesday" },
  { key: "wed", label: "Wednesday" },
  { key: "thu", label: "Thursday" },
  { key: "fri", label: "Friday" },
  { key: "sat", label: "Saturday" },
  { key: "sun", label: "Sunday" },
];

// Which template is assigned to which weekday (one per day, null = rest).
// Stored on the user's own profile doc: users/{uid}.weeklySchedule,
// shaped { mon: templateId | null, tue: ..., ... }.
export function useWeeklySchedule() {
  const { user } = useAuth();
  const [schedule, setSchedule] = useState({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!user) return;
    const unsub = onSnapshot(doc(db, "users", user.uid), (snap) => {
      setSchedule(snap.exists() ? snap.data().weeklySchedule ?? {} : {});
      setLoaded(true);
    });
    return unsub;
  }, [user]);

  const setDayTemplate = useCallback(
    async (dayKey, templateId) => {
      if (!user) return;
      await setDoc(doc(db, "users", user.uid), { weeklySchedule: { [dayKey]: templateId } }, { merge: true });
    },
    [user]
  );

  return { schedule, setDayTemplate, loaded };
}
