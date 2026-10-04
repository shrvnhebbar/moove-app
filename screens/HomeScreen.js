import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Polyline } from "react-native-svg";
import { User, CalendarDays, TrendingUp, ChevronRight, ChevronDown, ChevronUp, Scale, Trophy, CalendarCheck } from "lucide-react-native";
import { colors } from "../theme/colors";
import { shared } from "../theme/shared";
import Ring from "../components/Ring";
import DateStrip from "../components/DateStrip";
import Carousel from "../components/Carousel";
import GlassCard from "../components/GlassCard";
import SleepCard from "../components/SleepCard";
import { dateKey, isSameDay, startOfDay } from "../utils/dateUtils";
import { useAuth } from "../context/AuthContext";
import { useMeals } from "../hooks/useMeals";
import { usePersonalInfo } from "../hooks/usePersonalInfo";
import { useAchievements, describeAchievement } from "../hooks/useAchievements";
import { useTodaysWorkout } from "../hooks/useTodaysWorkout";
import { useCalorieGoal } from "../hooks/useCalorieGoal";
import { useSleep } from "../hooks/useSleep";
import TrendsScreen from "./TrendsScreen";
import SleepModal from "./SleepModal";

// Steps/calories-burned are mocked for now (indexed Mon..Sun by weekday). Swap
// for Google Fit / Apple HealthKit (e.g. via react-native-health-connect) once
// device sensor access is wired up.
const DAY_STATS = [
  { steps: 3200, distance: 2.4, kcalBurn: 118 },
  { steps: 4100, distance: 3.1, kcalBurn: 156 },
  { steps: 2800, distance: 2.1, kcalBurn: 98 },
  { steps: 5200, distance: 3.9, kcalBurn: 201 },
  { steps: 6100, distance: 4.6, kcalBurn: 245 },
  { steps: 4700, distance: 3.5, kcalBurn: 178 },
  { steps: 3900, distance: 2.9, kcalBurn: 142 },
];

// The read-only carousel: a frosted-glass card (GlassCard) laid out like a
// dashboard tile - colored icon + label on top, big white value with a dim
// caption centered below it. Lime is the highlight color.
const CARD_KEY = colors.accent;
const CARD_FG = colors.text;
const CARD_FG_DIM = "rgba(242,244,248,0.6)";

function Slide({ icon: Icon, label, main, sub }) {
  return (
    <View style={{ flex: 1, padding: 16, paddingBottom: 22 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}>
        <Icon size={16} color={CARD_KEY} />
        <Text style={{ color: CARD_FG, fontWeight: "600", fontSize: 14 }}>{label}</Text>
      </View>
      <View style={{ flex: 1, justifyContent: "center" }}>
        {main}
        {!!sub && (
          <Text style={{ color: CARD_FG_DIM, fontSize: 12, marginTop: 3 }} numberOfLines={2}>
            {sub}
          </Text>
        )}
      </View>
    </View>
  );
}

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { info } = usePersonalInfo();
  const { achievements } = useAchievements();
  const { template: todaysTemplate, loading: todayLoading } = useTodaysWorkout();
  const [selectedDate, setSelectedDate] = useState(() => startOfDay(new Date()));
  const [stripOpen, setStripOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const { totals } = useMeals(dateKey(selectedDate));
  const { calorieGoal } = useCalorieGoal();
  const [trendsVisible, setTrendsVisible] = useState(false);
  const [sleepVisible, setSleepVisible] = useState(false);
  const { hours: sleepHours, loaded: sleepLoaded, saveHours: saveSleep } = useSleep(dateKey(selectedDate));

  const isToday = isSameDay(selectedDate, new Date());
  const selectedIdx = (selectedDate.getDay() + 6) % 7; // Mon = 0
  const stats = DAY_STATS[selectedIdx];
  const maxSteps = Math.max(...DAY_STATS.map((d) => d.steps));
  const calPct = totals.kcal / calorieGoal;
  const firstName = (info.name || user?.displayName || "there").split(" ")[0];

  const latest = achievements[0];
  const latestInfo = latest ? describeAchievement(latest) : null;
  const latestDate = latest?.createdAt?.toDate?.().toLocaleDateString("en-US", { month: "short", day: "numeric" });

  // Pulling down at the top of the page reveals the date picker (RefreshControl
  // is how RN reports a pull-down on both platforms).
  const onPullDown = () => {
    setStripOpen(true);
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  };

  return (
    <SafeAreaView style={shared.screen} edges={["top"]}>
      <ScrollView
        style={shared.screen}
        contentContainerStyle={shared.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onPullDown}
            tintColor={colors.accent}
            colors={[colors.accent]}
            progressBackgroundColor={colors.surface2}
          />
        }
      >
        <View style={[shared.row, { marginTop: 6 }]}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: colors.surface2, borderWidth: 1, borderColor: colors.border, alignItems: "center", justifyContent: "center" }}>
              <User size={20} color={colors.dim} />
            </View>
            <View>
              <Text style={{ color: colors.text, fontWeight: "600", fontSize: 15 }}>Hi, {firstName}</Text>
              <Text style={shared.label}>Welcome back!</Text>
            </View>
          </View>
          <View style={shared.iconBtn}><CalendarDays size={17} color={colors.text} /></View>
        </View>

        <View style={{ height: 16, marginBottom: 6 }}>
          <TouchableOpacity
            onPress={() => setStripOpen((o) => !o)}
            accessibilityLabel={stripOpen ? "Hide dates" : "Show dates"}
            style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
          >
            {stripOpen ? <ChevronUp size={16} color={colors.dim} /> : <ChevronDown size={16} color={colors.dim} />}
          </TouchableOpacity>
          {!isToday && (
            <TouchableOpacity style={{ position: "absolute", right: 0, top: 0, bottom: 0, justifyContent: "center" }} onPress={() => setSelectedDate(startOfDay(new Date()))}>
              <Text style={{ color: colors.accent, fontSize: 12.5, lineHeight: 16, fontWeight: "600", includeFontPadding: false, textAlignVertical: "center" }}>
                Back to today
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <DateStrip open={stripOpen} selectedDate={selectedDate} onSelect={setSelectedDate} />

        <View style={[shared.card, { marginBottom: 12 }]}>
          <View style={[shared.row, { marginBottom: 14 }]}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <TrendingUp size={16} color={colors.accent} />
              <Text style={{ color: colors.text, fontWeight: "600", fontSize: 14.5 }}>Steps</Text>
            </View>
            <ChevronRight size={16} color={colors.dim} />
          </View>
          <View style={[shared.row, { alignItems: "flex-end" }]}>
            <View>
              <Text style={shared.num}>
                <Text style={{ fontSize: 22 }}>{stats.steps.toLocaleString()}</Text>
                <Text style={{ fontSize: 13, fontWeight: "500", color: colors.dim }}> steps</Text>
              </Text>
              <Text style={shared.label}>{stats.distance} km · {stats.kcalBurn} kcal</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 4, height: 44 }}>
              {DAY_STATS.map((d, i) => (
                <View key={i} style={{ width: 10, height: Math.max(8, (d.steps / maxSteps) * 44), borderRadius: 4, backgroundColor: i === selectedIdx ? colors.accent : colors.surface3 }} />
              ))}
            </View>
          </View>
        </View>

        <View style={{ flexDirection: "row", gap: 12, marginBottom: 12, minHeight: 142 }}>
          <SleepCard hours={sleepHours} loaded={sleepLoaded} onPress={() => setSleepVisible(true)} />
          <GlassCard style={{ flex: 1.8 }}>
            <Carousel style={{ flex: 1 }} dotColor="rgba(242,244,248,0.3)" activeDotColor={CARD_KEY}>
              <Slide
                icon={CalendarCheck}
                label="What's Today?"
                main={
                  <Text style={{ color: CARD_FG, fontWeight: "700", fontSize: 17, lineHeight: 22 }} numberOfLines={2}>
                    {todayLoading ? "…" : todaysTemplate ? todaysTemplate.name : "Rest day"}
                  </Text>
                }
                sub={
                  todayLoading
                    ? ""
                    : todaysTemplate
                      ? todaysTemplate.subtitle || `${todaysTemplate.exercises.length} exercises`
                      : "Nothing scheduled"
                }
              />
              <Slide
                icon={Scale}
                label="Current weight"
                main={
                  <Text style={{ color: CARD_FG, fontSize: 30, fontWeight: "700" }} numberOfLines={1} adjustsFontSizeToFit>
                    {info.weightKg || "--"}
                  </Text>
                }
                sub={info.weightKg ? "kg" : "Add it in Personal Information"}
              />
              <Slide
                icon={Trophy}
                label="Achievement"
                main={
                  <Text style={{ color: CARD_FG, fontWeight: "700", fontSize: 15, lineHeight: 20 }} numberOfLines={2}>
                    {latestInfo ? latestInfo.title : "No achievements yet"}
                  </Text>
                }
                sub={latestInfo ? [latestInfo.subtitle, latestDate].filter(Boolean).join(" · ") : "Log a workout to unlock one"}
              />
            </Carousel>
          </GlassCard>
        </View>

        <TouchableOpacity
          style={[shared.card, { marginBottom: 12 }]}
          activeOpacity={isToday ? 0.2 : 1}
          onPress={isToday ? () => navigation.navigate("Nutrition") : undefined}
        >
          <View style={shared.row}>
            <View>
              <Text style={[shared.label, { marginBottom: 4 }]}>Calories intake</Text>
              <Text style={shared.num}>
                <Text style={{ fontSize: 22 }}>{totals.kcal}</Text>
                <Text style={{ fontSize: 13, fontWeight: "500", color: colors.dim }}> / {calorieGoal} kcal</Text>
              </Text>
            </View>
            <Ring pct={calPct} color={colors.accent} value={`${Math.round(calPct * 100)}%`} size={54} />
          </View>
          <View style={shared.divider} />
          <View style={shared.row}>
            <View style={{ alignItems: "center", flex: 1 }}>
              <Text style={{ ...shared.num, fontSize: 14 }}>{totals.p}g</Text>
              <Text style={shared.label}>Protein</Text>
            </View>
            <View style={{ alignItems: "center", flex: 1 }}>
              <Text style={{ ...shared.num, fontSize: 14 }}>{totals.c}g</Text>
              <Text style={shared.label}>Carbs</Text>
            </View>
            <View style={{ alignItems: "center", flex: 1 }}>
              <Text style={{ ...shared.num, fontSize: 14 }}>{totals.f}g</Text>
              <Text style={shared.label}>Fat</Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={[shared.card, shared.row]} onPress={() => setTrendsVisible(true)}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <TrendingUp size={18} color={colors.accent} />
            <View>
              <Text style={{ color: colors.text, fontWeight: "600", fontSize: 14.5 }}>View Trends</Text>
              <Text style={shared.label}>Body weight, body fat %, exercise progress</Text>
            </View>
          </View>
          <ChevronRight size={16} color={colors.dim} />
        </TouchableOpacity>
      </ScrollView>
      <TrendsScreen visible={trendsVisible} onClose={() => setTrendsVisible(false)} />
      <SleepModal
        visible={sleepVisible}
        onClose={() => setSleepVisible(false)}
        dateLabel={isToday ? "Today" : selectedDate.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
        savedHours={sleepHours}
        onSave={saveSleep}
      />
    </SafeAreaView>
  );
}
