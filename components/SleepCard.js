import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { colors } from "../theme/colors";
import { shared } from "../theme/shared";
import { SLEEP_GOAL, sleepColor } from "../utils/sleep";

// Home's sleep tile: the logged hours top-left and a hint at the bottom-left.
// The border takes the sleep color (red / yellow / green / blue).
export default function SleepCard({ hours, loaded, onPress }) {
  const logged = loaded && hours != null;
  const tint = logged ? sleepColor(hours) : null;

  const remaining = logged ? SLEEP_GOAL - hours : 0;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityLabel="Log sleep"
      style={[shared.card, { flex: 1, padding: 14, borderWidth: 1.5, borderColor: tint ?? colors.border }]}
    >
      <View style={{ flex: 1, justifyContent: "space-between" }}>
        <View>
          <Text style={{ color: logged ? tint : colors.dim2, fontSize: 38, fontWeight: "700", lineHeight: 42 }}>
            {!loaded ? "…" : logged ? hours : "--"}
          </Text>
          <Text style={{ color: colors.dim, fontSize: 13 }}>
            {!loaded ? "" : logged ? (hours === 1 ? "hr slept" : "hrs slept") : "Tap to log"}
          </Text>
        </View>
        {logged && (
          <View>
            <Text style={{ color: colors.text, fontSize: 14, fontWeight: "600" }}>
              {remaining <= 0 ? "Goal reached" : `${remaining} hr${remaining === 1 ? "" : "s"} more`}
            </Text>
            <Text style={{ color: colors.dim, fontSize: 12.5 }}>
              {remaining <= 0 ? `${SLEEP_GOAL}+ hours` : `to reach ${SLEEP_GOAL} hrs`}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}
