import React from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { colors, styles } from "../constants/theme";

export function Button({
  title,
  onPress,
  secondary = false,
  disabled = false,
  compact = false,
  danger = false,
  style,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        compact && styles.buttonCompact,
        secondary && styles.buttonSecondary,
        danger && styles.buttonDanger,
        disabled && styles.buttonDisabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          secondary && styles.buttonSecondaryText,
          danger && styles.buttonDangerText,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}
export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  secureTextEntry = false,
  keyboardType = "default",
  style,
  autoCapitalize,
}) {
  return (
    <View style={[styles.fieldWrap, style]}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.faint}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        multiline={multiline}
        autoCapitalize={autoCapitalize || "sentences"}
        style={[styles.input, multiline && styles.multilineInput]}
      />
    </View>
  );
}
export function RoleBadge({ role }) {
  const manager = role === "Manager";
  return (
    <View
      style={[
        styles.badge,
        manager ? styles.managerBadge : styles.developerBadge,
      ]}
    >
      <Text
        style={[
          styles.badgeText,
          manager ? styles.managerText : styles.developerText,
        ]}
      >
        {role}
      </Text>
    </View>
  );
}
export function PriorityBadge({ priority }) {
  const tone =
    priority === "High" ? "High" : priority === "Medium" ? "Medium" : "Low";
  return (
    <View style={[styles.priorityBadge, styles[`priority${tone}`]]}>
      <Text style={[styles.priorityText, styles[`priority${tone}Text`]]}>
        {priority}
      </Text>
    </View>
  );
}
export function SectionLabel({ children, style }) {
  return <Text style={[styles.sectionLabel, style]}>{children}</Text>;
}
export function Header({ title, onBack, right }) {
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        onPress={onBack}
        style={styles.backButton}
      >
        <Text style={styles.backText}>‹</Text>
      </Pressable>
      <Text numberOfLines={1} style={styles.headerTitle}>
        {title}
      </Text>
      {right || <View style={{ width: 42 }} />}
    </View>
  );
}
export function TabSwitch({ items, value, onChange }) {
  return (
    <View style={styles.tabSwitch}>
      {items.map((item) => (
        <Pressable
          key={item}
          onPress={() => onChange(item)}
          style={[styles.tabOption, value === item && styles.tabOptionActive]}
        >
          <Text
            style={[
              styles.tabOptionText,
              value === item && styles.tabOptionTextActive,
            ]}
          >
            {item}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
