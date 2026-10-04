import React, { useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity, Animated } from "react-native";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { colors } from "../theme/colors";
import { addDays, dateKey, isSameDay, startOfDay, startOfWeek } from "../utils/dateUtils";

const STRIP_HEIGHT = 104; // week nav row + day pills + bottom spacing
const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const fmtShort = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

// Collapsible Mon-Sun week picker. `open` slides it in/out; ‹ › move between
// weeks (never past the current one); future days can't be selected.
export default function DateStrip({ open, selectedDate, onSelect }) {
  const [weekStart, setWeekStart] = useState(() => startOfWeek(selectedDate));
  const anim = useRef(new Animated.Value(open ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: open ? 1 : 0, duration: 260, useNativeDriver: false }).start();
  }, [open, anim]);

  // Jump to the right week when the selection changes from outside (e.g. "Back to today").
  const selectedKey = dateKey(selectedDate);
  useEffect(() => {
    setWeekStart(startOfWeek(selectedDate));
  }, [selectedKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const today = startOfDay(new Date());
  const atCurrentWeek = isSameDay(weekStart, startOfWeek(today));
  const height = anim.interpolate({ inputRange: [0, 1], outputRange: [0, STRIP_HEIGHT] });

  return (
    <Animated.View style={{ height, opacity: anim, overflow: "hidden" }} pointerEvents={open ? "auto" : "none"}>
      <View style={{ height: STRIP_HEIGHT }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", height: 28, marginBottom: 10 }}>
          <TouchableOpacity onPress={() => setWeekStart((w) => addDays(w, -7))} hitSlop={{ top: 8, bottom: 8, left: 8, right: 12 }}>
            <ChevronLeft size={18} color={colors.dim} />
          </TouchableOpacity>
          <Text style={{ color: colors.dim, fontSize: 12.5, fontWeight: "600" }}>
            {fmtShort(weekStart)} – {fmtShort(addDays(weekStart, 6))}
          </Text>
          <TouchableOpacity
            onPress={() => setWeekStart((w) => addDays(w, 7))}
            disabled={atCurrentWeek}
            hitSlop={{ top: 8, bottom: 8, left: 12, right: 8 }}
            style={{ opacity: atCurrentWeek ? 0.25 : 1 }}
          >
            <ChevronRight size={18} color={colors.dim} />
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: "row" }}>
          {DAY_LABELS.map((label, i) => {
            const date = addDays(weekStart, i);
            const future = date.getTime() > today.getTime();
            const active = isSameDay(date, selectedDate);
            const isToday = isSameDay(date, today);
            return (
              <TouchableOpacity
                key={label}
                disabled={future}
                onPress={() => onSelect(date)}
                style={{
                  flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 14, marginHorizontal: 1,
                  backgroundColor: active ? colors.accent : "transparent", opacity: future ? 0.3 : 1,
                }}
              >
                <Text style={{ fontSize: 11, color: active ? colors.accentInk : colors.dim }}>{label}</Text>
                <Text
                  style={{
                    fontSize: 14, fontWeight: "700", marginTop: 2,
                    color: active ? colors.accentInk : isToday ? colors.text : colors.dim,
                  }}
                >
                  {date.getDate()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </Animated.View>
  );
}
