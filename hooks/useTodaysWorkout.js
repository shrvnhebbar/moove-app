import { useTemplates } from "./useTemplates";
import { useHiddenTemplates } from "./useHiddenTemplates";
import { useWeeklySchedule, SCHEDULE_DAYS } from "./useWeeklySchedule";
import { DEFAULT_TEMPLATES } from "../data/templates";

// The template assigned to today's weekday. `template` is null on a rest day,
// when nothing is assigned, or when the assigned template has since been
// deleted. `loading` stays true until the schedule and templates have arrived,
// so callers can avoid flashing "Rest day" while data is still loading.
export function useTodaysWorkout() {
  const { schedule, loaded: scheduleLoaded } = useWeeklySchedule();
  const { templates: customTemplates, loaded: templatesLoaded } = useTemplates();
  const { hiddenIds } = useHiddenTemplates();

  const available = [...DEFAULT_TEMPLATES.filter((t) => !hiddenIds.includes(t.id)), ...customTemplates];
  const day = SCHEDULE_DAYS[(new Date().getDay() + 6) % 7];
  const template = available.find((t) => t.id === schedule[day.key]) ?? null;

  return { day, template, loading: !(scheduleLoaded && templatesLoaded) };
}
