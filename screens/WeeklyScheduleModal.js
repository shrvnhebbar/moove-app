import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Modal, Alert } from "react-native";
import { X } from "lucide-react-native";
import { colors } from "../theme/colors";
import { shared } from "../theme/shared";
import Dropdown from "../components/Dropdown";
import { useWeeklySchedule, SCHEDULE_DAYS } from "../hooks/useWeeklySchedule";

const REST = "rest";

// Popup for assigning a workout template to each day of the week.
// `templates`: [{ id, name }] - everything currently available to pick from.
// Each change is saved immediately.
export default function WeeklyScheduleModal({ visible, onClose, templates }) {
  const { schedule, setDayTemplate } = useWeeklySchedule();
  const todayKey = SCHEDULE_DAYS[(new Date().getDay() + 6) % 7].key;

  const options = [{ key: REST, label: "Rest day" }, ...templates.map((t) => ({ key: t.id, label: t.name }))];

  const onChange = async (dayKey, optionKey) => {
    try {
      await setDayTemplate(dayKey, optionKey === REST ? null : optionKey);
    } catch (e) {
      Alert.alert("Couldn't save schedule", e.message);
    }
  };

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "center", paddingHorizontal: 20 }}>
        <View style={[shared.card, { maxHeight: "88%", padding: 18 }]}>
          <View style={[shared.row, { marginBottom: 4 }]}>
            <Text style={shared.h2}>Weekly Schedule</Text>
            <TouchableOpacity style={shared.iconBtn} onPress={onClose}>
              <X size={18} color={colors.text} />
            </TouchableOpacity>
          </View>
          <Text style={[shared.label, { marginBottom: 16 }]}>Pick a template for each day.</Text>

          <ScrollView showsVerticalScrollIndicator={false}>
            {SCHEDULE_DAYS.map((day) => {
              const assigned = schedule[day.key];
              // A template that was deleted since it was assigned just shows as a rest day.
              const value = templates.some((t) => t.id === assigned) ? assigned : REST;
              return (
                <View key={day.key} style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <View style={{ width: 88 }}>
                    <Text style={{ color: colors.text, fontSize: 13.5, fontWeight: "600" }}>{day.label}</Text>
                    {day.key === todayKey && <Text style={{ color: colors.accent, fontSize: 11, fontWeight: "700", marginTop: 1 }}>Today</Text>}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Dropdown value={value} options={options} onChange={(k) => onChange(day.key, k)} />
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
