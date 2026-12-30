import React, { useState } from "react";
import { View, Text, ScrollView, TextInput, TouchableOpacity, Modal, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { X, Trash, Plus, Minus, Save, Check } from "lucide-react-native";
import { colors } from "../theme/colors";
import { shared } from "../theme/shared";
import { INGREDIENTS, INGREDIENTS_BY_ID } from "../data/ingredients";
import { recipeTotals, recipeRows, entryName } from "../utils/recipe";

const GRAMS_PER_TSP = 4.5;
const SPOONED = ["oil", "ghee", "butter"]; // easier to judge in teaspoons
const DEFAULT_ADD_GRAMS = 10;

const fmt1 = (v) => Number(v || 0).toFixed(1);
const gramsText = (g) => String(Math.round(g * 10) / 10);
const toRow = ({ id, g }, key) => ({ key, id, g, text: gramsText(g) });

// Full-screen popup for one recipe-based food: choose a size and how many, then
// adjust the ingredients. Calories and macros always come from the rows shown.
// Pass `entry` to edit something already logged. The parent mounts this only
// while it is open, so the state below starts fresh every time.
export default function FoodDetailModal({ recipe, recipeId = null, entry, actionLabel, onClose, onSubmit, onSaveVersion }) {
  const [portionIndex, setPortionIndex] = useState(() => {
    const found = entry ? recipe.portions.findIndex((p) => p.label === entry.portion) : -1;
    return found >= 0 ? found : recipe.defaultPortion;
  });
  const [countText, setCountText] = useState(String(entry?.count ?? 1));
  // Cooked amount the rows currently describe (portion grams x count).
  const [scale, setScale] = useState(() => recipe.portions[portionIndex].grams * (entry?.count ?? 1));
  const [rows, setRows] = useState(() => (entry?.ingredients ?? recipeRows(recipe, portionIndex)).map(toRow));
  const [picking, setPicking] = useState(false);
  const [search, setSearch] = useState("");
  const [versionName, setVersionName] = useState(null); // null until "Save as my version" is tapped
  const [versionSaved, setVersionSaved] = useState(false);

  const count = Number(countText) || 0;
  const portion = recipe.portions[portionIndex];
  const totals = recipeTotals(rows);
  const canSubmit = count > 0 && rows.some((r) => r.g > 0);

  // Changing size or count scales every row, so earlier edits are kept in proportion.
  const rescale = (nextIndex, nextCountText) => {
    setPortionIndex(nextIndex);
    setCountText(nextCountText);
    const next = recipe.portions[nextIndex].grams * (Number(nextCountText) || 0);
    if (next <= 0) return;
    const ratio = next / scale;
    setRows((list) => list.map((r) => toRow({ id: r.id, g: r.g * ratio }, r.key)));
    setScale(next);
  };

  const stepCount = (direction) => {
    const next = direction > 0 ? (count < 1 ? 1 : count + 1) : count > 1 ? count - 1 : 0.5;
    rescale(portionIndex, String(next));
  };

  const editRow = (key, value) => {
    const text = value.replace(/[^0-9.]/g, "");
    setRows((list) => list.map((r) => (r.key === key ? { ...r, text, g: Number(text) || 0 } : r)));
    setVersionSaved(false);
  };

  const removeRow = (key) => {
    setRows((list) => list.filter((r) => r.key !== key));
    setVersionSaved(false);
  };

  const addIngredient = (id) => {
    const g = SPOONED.includes(id) ? GRAMS_PER_TSP : DEFAULT_ADD_GRAMS;
    setRows((list) => [...list, toRow({ id, g }, list.reduce((max, r) => Math.max(max, r.key), -1) + 1)]);
    setPicking(false);
    setSearch("");
    setVersionSaved(false);
  };

  const savedRows = (divideBy = 1) =>
    rows.filter((r) => r.g > 0).map((r) => ({ id: r.id, g: Math.round((r.g / divideBy) * 100) / 100 }));

  const submit = () => {
    if (!canSubmit) return;
    onSubmit({
      name: entryName(recipe.name, portion.label, count),
      baseName: recipe.name,
      recipeId,
      portion: portion.label,
      count,
      ...totals,
      ingredients: savedRows(),
    });
  };

  // Saves one portion of what's on screen under My Foods.
  const saveVersion = async () => {
    if (!versionName.trim() || !canSubmit) return;
    const one = savedRows(count);
    try {
      await onSaveVersion({
        name: versionName.trim(),
        ...recipeTotals(one),
        unit: "serving",
        baseQty: 1,
        recipe: one,
        ingredients: one.map((r) => ({ name: INGREDIENTS_BY_ID[r.id].name, qty: r.g, unit: "g" })),
      });
      setVersionName(null);
      setVersionSaved(true);
    } catch (e) {
      Alert.alert("Couldn't save your version", e.message);
    }
  };

  const available = INGREDIENTS.filter(
    (i) => !rows.some((r) => r.id === i.id) && i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Modal visible animationType="slide" onRequestClose={() => (picking ? setPicking(false) : onClose())}>
      <SafeAreaView style={shared.screen} edges={["top"]}>
        <View style={[shared.row, { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 8 }]}>
          <Text style={[shared.h2, { flex: 1, marginRight: 10 }]}>{picking ? "Add Ingredient" : recipe.name}</Text>
          <TouchableOpacity style={shared.iconBtn} onPress={() => (picking ? setPicking(false) : onClose())}>
            <X size={18} color={colors.text} />
          </TouchableOpacity>
        </View>

        {picking ? (
          <ScrollView contentContainerStyle={shared.content} keyboardShouldPersistTaps="handled">
            <TextInput
              style={[shared.input, { marginBottom: 14 }]}
              placeholder="Search ingredients"
              placeholderTextColor={colors.dim2}
              value={search}
              onChangeText={setSearch}
            />
            {available.length === 0 && <Text style={shared.label}>No ingredients match "{search}".</Text>}
            {available.map((i) => (
              <TouchableOpacity key={i.id} style={[shared.card, shared.row, { marginBottom: 8 }]} onPress={() => addIngredient(i.id)}>
                <View style={{ flex: 1, marginRight: 10 }}>
                  <Text style={{ color: colors.text, fontWeight: "600", fontSize: 13.5 }}>{i.name}</Text>
                  <Text style={[shared.label, { marginTop: 2 }]}>
                    per 100g · {i.kcal} kcal · P {fmt1(i.p)}g · C {fmt1(i.c)}g · F {fmt1(i.f)}g
                  </Text>
                </View>
                <Plus size={15} color={colors.dim} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        ) : (
          <ScrollView contentContainerStyle={shared.content} keyboardShouldPersistTaps="handled">
            {recipe.portions.length > 1 && (
              <View style={{ flexDirection: "row", gap: 8, marginBottom: 12 }}>
                {recipe.portions.map((p, index) => {
                  const isActive = index === portionIndex;
                  return (
                    <TouchableOpacity
                      key={p.label}
                      onPress={() => rescale(index, countText)}
                      style={[shared.btn, { flex: 1, paddingVertical: 10, paddingHorizontal: 6 }, isActive ? shared.btnPrimary : shared.btnGhost]}
                    >
                      <Text style={isActive ? [shared.btnPrimaryText, { fontSize: 13 }] : shared.btnGhostText}>{p.label}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}

            <View style={[shared.row, { marginBottom: 14 }]}>
              <View>
                <Text style={{ color: colors.text, fontSize: 13.5, fontWeight: "600" }}>How many</Text>
                {recipe.yield > 1 && <Text style={shared.label}>{portion.label}: {portion.grams} g cooked each</Text>}
              </View>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <TouchableOpacity style={shared.iconBtn} onPress={() => stepCount(-1)}>
                  <Minus size={15} color={colors.text} />
                </TouchableOpacity>
                <TextInput
                  style={[shared.input, { width: 64, textAlign: "center", paddingHorizontal: 4 }]}
                  keyboardType="numeric"
                  value={countText}
                  onChangeText={(v) => rescale(portionIndex, v.replace(/[^0-9.]/g, ""))}
                />
                <TouchableOpacity style={shared.iconBtn} onPress={() => stepCount(1)}>
                  <Plus size={15} color={colors.text} />
                </TouchableOpacity>
              </View>
            </View>

            <View style={[shared.card, { marginBottom: 18 }]}>
              <View style={shared.row}>
                <Text style={{ ...shared.num, fontSize: 22 }}>{totals.kcal} kcal</Text>
                <Text style={shared.label}>
                  P {fmt1(totals.p)}g · C {fmt1(totals.c)}g · F {fmt1(totals.f)}g
                </Text>
              </View>
            </View>

            <Text style={[shared.h3, { marginBottom: 2 }]}>Ingredients</Text>
            <Text style={[shared.label, { marginBottom: 10 }]}>
              Uncooked weights for the amount above.{recipe.fried ? " Oil shown is what the food absorbs." : ""}
            </Text>

            {rows.map((r) => {
              const ing = INGREDIENTS_BY_ID[r.id];
              if (!ing) return null;
              return (
                <View key={r.key} style={[shared.card, shared.row, { marginBottom: 8, paddingVertical: 10, paddingHorizontal: 14 }]}>
                  <View style={{ flex: 1, marginRight: 10 }}>
                    <Text style={{ color: colors.text, fontWeight: "600", fontSize: 13.5 }}>{ing.name}</Text>
                    <Text style={[shared.label, { marginTop: 2 }]}>
                      {Math.round((ing.kcal * r.g) / 100)} kcal
                      {SPOONED.includes(r.id) ? ` · about ${fmt1(r.g / GRAMS_PER_TSP)} tsp` : ""}
                    </Text>
                  </View>
                  <TextInput
                    style={[shared.input, { width: 72, textAlign: "right", paddingHorizontal: 10 }]}
                    keyboardType="numeric"
                    value={r.text}
                    onChangeText={(v) => editRow(r.key, v)}
                  />
                  <Text style={[shared.label, { marginLeft: 6, marginRight: 12 }]}>g</Text>
                  <TouchableOpacity onPress={() => removeRow(r.key)} hitSlop={8}>
                    <Trash size={15} color={colors.dim} />
                  </TouchableOpacity>
                </View>
              );
            })}

            <TouchableOpacity style={[shared.btn, shared.btnGhost, { marginTop: 4, marginBottom: 20 }]} onPress={() => setPicking(true)}>
              <Plus size={14} color={colors.text} />
              <Text style={shared.btnGhostText}>Add Ingredient</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[shared.btn, shared.btnPrimary, !canSubmit && { opacity: 0.5 }]}
              onPress={submit}
              disabled={!canSubmit}
            >
              <Check size={16} color={colors.accentInk} />
              <Text style={shared.btnPrimaryText}>{actionLabel}</Text>
            </TouchableOpacity>

            {onSaveVersion &&
              (versionName === null ? (
                <TouchableOpacity
                  style={[shared.btn, shared.btnOutline, { marginTop: 10 }]}
                  onPress={() => setVersionName(`My ${recipe.name}`)}
                  disabled={versionSaved || !canSubmit}
                >
                  <Save size={15} color={colors.text} />
                  <Text style={shared.btnOutlineText}>{versionSaved ? "Saved to My Foods" : "Save as my version"}</Text>
                </TouchableOpacity>
              ) : (
                <View style={{ marginTop: 14 }}>
                  <Text style={[shared.label, { marginBottom: 6 }]}>Name for your version (saved as one {portion.label.toLowerCase()})</Text>
                  <TextInput style={[shared.input, { marginBottom: 10 }]} value={versionName} onChangeText={setVersionName} />
                  <TouchableOpacity style={[shared.btn, shared.btnGhost]} onPress={saveVersion}>
                    <Save size={15} color={colors.text} />
                    <Text style={shared.btnGhostText}>Save to My Foods</Text>
                  </TouchableOpacity>
                </View>
              ))}
          </ScrollView>
        )}
      </SafeAreaView>
    </Modal>
  );
}
