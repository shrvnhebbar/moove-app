import { useEffect, useState, useCallback } from "react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";
import { dateKey } from "../utils/dateUtils";

export const MEAL_NAMES = ["Uncategorized", "Breakfast", "Lunch", "Dinner"];
const emptyDay = () => ({ Uncategorized: [], Breakfast: [], Lunch: [], Dinner: [] });

// Stores one document per user per day at: users/{uid}/nutritionLogs/{yyyy-mm-dd}
// `dayKey` ("yyyy-mm-dd") picks which day to read; omit it for today.
export function useMeals(dayKey) {
  const { user } = useAuth();
  const [meals, setMeals] = useState(emptyDay());
  const [loading, setLoading] = useState(true);
  const dayId = dayKey ?? dateKey(new Date());

  useEffect(() => {
    if (!user) return;
    setMeals(emptyDay());
    setLoading(true);
    const ref = doc(db, "users", user.uid, "nutritionLogs", dayId);
    const unsub = onSnapshot(ref, (snap) => {
      setMeals(snap.exists() ? { ...emptyDay(), ...snap.data() } : emptyDay());
      setLoading(false);
    });
    return unsub;
  }, [user, dayId]);

  const addFood = useCallback(
    async (mealName, food) => {
      if (!user || !MEAL_NAMES.includes(mealName)) return;
      const next = { ...meals, [mealName]: [...meals[mealName], { id: Date.now().toString(), ...food }] };
      await setDoc(doc(db, "users", user.uid, "nutritionLogs", dayId), next, { merge: true });
    },
    [user, meals, dayId]
  );

  const updateFood = useCallback(
    async (mealName, foodId, food) => {
      if (!user) return;
      const next = { ...meals, [mealName]: meals[mealName].map((f) => (f.id === foodId ? { id: foodId, ...food } : f)) };
      await setDoc(doc(db, "users", user.uid, "nutritionLogs", dayId), next, { merge: true });
    },
    [user, meals, dayId]
  );

  const removeFood = useCallback(
    async (mealName, foodId) => {
      if (!user) return;
      const next = { ...meals, [mealName]: meals[mealName].filter((f) => f.id !== foodId) };
      await setDoc(doc(db, "users", user.uid, "nutritionLogs", dayId), next, { merge: true });
    },
    [user, meals, dayId]
  );

  const rawTotals = Object.values(meals)
    .flat()
    .reduce((acc, f) => ({ kcal: acc.kcal + (f.kcal || 0), p: acc.p + (f.p || 0), c: acc.c + (f.c || 0), f: acc.f + (f.f || 0) }), { kcal: 0, p: 0, c: 0, f: 0 });
  const totals = {
    kcal: Math.round(rawTotals.kcal),
    p: Math.round(rawTotals.p * 10) / 10,
    c: Math.round(rawTotals.c * 10) / 10,
    f: Math.round(rawTotals.f * 10) / 10,
  };

  return { meals, totals, addFood, updateFood, removeFood, loading };
}
