// Built-in workout templates. Users can delete these (tracked in
// users/{uid}.hiddenDefaultTemplates) and add their own (users/{uid}/templates).
export const DEFAULT_TEMPLATES = [
  { id: "t1", name: "Push Day", subtitle: "Chest · Shoulders · Triceps", exercises: ["Bench Press", "Overhead Press", "Tricep Pushdown"] },
  { id: "t2", name: "Pull Day", subtitle: "Back · Biceps", exercises: ["Deadlift", "Lat Pulldown", "Barbell Curl"] },
  { id: "t3", name: "Leg Day", subtitle: "Quads · Hams · Glutes", exercises: ["Back Squat", "Leg Press", "Romanian Deadlift"] },
];
