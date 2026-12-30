import React from "react";
import { View, StyleSheet } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Rect } from "react-native-svg";
import { colors } from "../theme/colors";

// Frosted-glass card without a blur library: a dark base, a diagonal white
// sheen, a gradient edge lit with the accent color at the top-left, and a faint
// specular line along the top. The overlay never affects layout.
export default function GlassCard({ children, style, radius = 20, base = "#1F2330", edge = colors.accent }) {
  return (
    <View style={[{ borderRadius: radius, backgroundColor: base, overflow: "hidden" }, style]}>
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" pointerEvents="none">
        <Defs>
          <LinearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.16" />
            <Stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0.04" />
            <Stop offset="1" stopColor="#FFFFFF" stopOpacity="0.07" />
          </LinearGradient>
          <LinearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={edge} stopOpacity="0.75" />
            <Stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.1" />
            <Stop offset="1" stopColor={edge} stopOpacity="0.3" />
          </LinearGradient>
          <LinearGradient id="specular" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
            <Stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.45" />
            <Stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#sheen)" />
        {/* 2px stroke centered on the edge: the outer half is clipped, leaving a 1px rim */}
        <Rect x="0" y="0" width="100%" height="100%" rx={radius} ry={radius} fill="none" stroke="url(#edge)" strokeWidth="2" />
        <Rect x="12%" y="1" width="76%" height="1" fill="url(#specular)" />
      </Svg>
      {children}
    </View>
  );
}
