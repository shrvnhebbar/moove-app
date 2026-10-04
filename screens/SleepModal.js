import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Modal, Alert } from "react-native";
import Slider from "@react-native-community/slider";
import { X, Moon, Save } from "lucide-react-native";
import { colors } from "../theme/colors";
import { shared } from "../theme/shared";
import { SLEEP_MIN, SLEEP_MAX, sleepColor } from "../utils/sleep";

const DEFAULT_HOURS = 7;

// Popup for logging how many hours were slept (whole hours, 0-10) on one day.
// The slider edits a draft; nothing is stored until Save. The readout, track and
// thumb take the same color the card's border will have.
export default function SleepModal({ visible, onClose, dateLabel, savedHours, onSave }) {
  const [hours, setHours] = useState(DEFAULT_HOURS);
  const [saving, setSaving] = useState(false);

  // Start each opening from what's saved for the day (or a typical night).
  useEffect(() => {
    if (visible) setHours(savedHours ?? DEFAULT_HOURS);
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  const color = sleepColor(hours);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(hours);
      onClose();
    } catch (e) {
      Alert.alert("Couldn't save sleep", e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "center", paddingHorizontal: 20 }}>
        <View style={[shared.card, { padding: 20 }]}>
          <View style={[shared.row, { marginBottom: 4 }]}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Moon size={18} color={color} />
              <Text style={shared.h2}>Sleep</Text>
            </View>
            <TouchableOpacity style={shared.iconBtn} onPress={onClose}>
              <X size={18} color={colors.text} />
            </TouchableOpacity>
          </View>
          <Text style={[shared.label, { marginBottom: 20 }]}>How long did you sleep? · {dateLabel}</Text>

          <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "center", gap: 6, marginBottom: 8 }}>
            <Text style={{ color, fontSize: 56, fontWeight: "700", lineHeight: 62 }}>{hours}</Text>
            <Text style={{ color: colors.dim, fontSize: 16, marginBottom: 10 }}>{hours === 1 ? "hour" : "hours"}</Text>
          </View>

          <Slider
            minimumValue={SLEEP_MIN}
            maximumValue={SLEEP_MAX}
            step={1}
            value={hours}
            onValueChange={(v) => setHours(Math.round(v))}
            minimumTrackTintColor={color}
            maximumTrackTintColor={colors.surface3}
            thumbTintColor={color}
            style={{ height: 40 }}
          />
          <View style={[shared.row, { paddingHorizontal: 6, marginBottom: 20 }]}>
            <Text style={shared.label}>{SLEEP_MIN}h</Text>
            <Text style={shared.label}>{SLEEP_MAX}h</Text>
          </View>

          <TouchableOpacity style={[shared.btn, shared.btnPrimary]} onPress={handleSave} disabled={saving}>
            <Save size={16} color={colors.accentInk} />
            <Text style={shared.btnPrimaryText}>{saving ? "Saving..." : "Save"}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
