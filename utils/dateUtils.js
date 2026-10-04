// "yyyy-mm-dd" in local time - matches the nutritionLogs document ids.
export const dateKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};

// Monday of the week containing d.
export const startOfWeek = (d) => addDays(startOfDay(d), -((d.getDay() + 6) % 7));

export const isSameDay = (a, b) => dateKey(a) === dateKey(b);
