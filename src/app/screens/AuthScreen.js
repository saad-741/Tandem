import React from "react";
import { ScrollView, Text, View } from "react-native";
import { Button, Field, TabSwitch } from "../components/UI";
import { styles } from "../constants/theme";

export default function AuthScreen(p) {
  return (
    <ScrollView
      contentContainerStyle={styles.authContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.brandMark}>
        <View style={styles.brandDot} />
        <View style={styles.brandDotBack} />
      </View>
      <Text style={styles.brand}>Tandem</Text>
      <Text style={styles.tagline}>
        Assign tasks to your developers and track every task’s progress on one
        shared board.
      </Text>
      <TabSwitch
        items={["Log In", "Sign Up"]}
        value={p.mode}
        onChange={p.onModeChange}
      />
      {p.mode === "Sign Up" && (
        <Field
          label="Name"
          value={p.name}
          onChangeText={p.setName}
          placeholder="Your name"
        />
      )}
      <Field
        label="Email"
        value={p.email}
        onChangeText={p.setEmail}
        placeholder="you@gmail.com"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Field
        label="Password"
        value={p.password}
        onChangeText={p.setPassword}
        placeholder="Enter your password"
        secureTextEntry
      />
      {!!p.error && <Text style={styles.errorText}>{p.error}</Text>}
      <Button title={p.mode} onPress={p.onSubmit} style={styles.fullButton} />
      <Text style={styles.switchHint}>
        {p.mode === "Log In"
          ? "New to Tandem? Switch to "
          : "Already have an account? Switch to "}
        <Text onPress={p.onToggleMode} style={styles.linkText}>
          {p.mode === "Log In" ? "Sign Up" : "Log In"}
        </Text>
        {p.mode === "Log In" ? " to create an account." : "."}
      </Text>
    </ScrollView>
  );
}
