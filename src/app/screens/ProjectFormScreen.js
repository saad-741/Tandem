import React from "react";
import { ScrollView, Text, View } from "react-native";
import { Button, Field, Header, TabSwitch } from "../components/UI";
import { styles } from "../constants/theme";

export default function ProjectFormScreen(p) {
  const createMode = p.mode === "Create";
  return (
    <>
      <Header
        title={createMode ? "New Project" : "Join a Project"}
        onBack={p.onBack}
      />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <TabSwitch
          items={["Create", "Join"]}
          value={p.mode}
          onChange={p.onModeChange}
        />
        {createMode ? (
          <>
            <Field
              label="Project name"
              value={p.name}
              onChangeText={p.setName}
              placeholder="e.g. Campus Portal App"
            />
            <Field
              label="Description"
              value={p.description}
              onChangeText={p.setDescription}
              placeholder="What is your team building?"
              multiline
            />
            <View style={styles.formRow}>
              <Field
                label="Start date"
                value={p.start}
                onChangeText={p.setStart}
                placeholder="05 Dec 2026"
                style={styles.halfField}
              />
              <Field
                label="Deadline"
                value={p.deadline}
                onChangeText={p.setDeadline}
                placeholder="18 Dec 2026"
                style={styles.halfField}
              />
            </View>
            {!!p.error && <Text style={styles.errorText}>{p.error}</Text>}
            <Button
              title="Create Project"
              onPress={p.onCreate}
              style={styles.fullButton}
            />
            {!!p.createdCode && (
              <View style={styles.inviteCard}>
                <View style={styles.inviteTop}>
                  <View>
                    <Text style={styles.inviteLabel}>Invitation code</Text>
                    <Text style={styles.inviteCode}>{p.createdCode}</Text>
                  </View>
                  <Button
                    title={p.sharedCode === p.createdCode ? "Shared" : "Share"}
                    secondary
                    compact
                    onPress={() => p.onShare(p.createdCode)}
                  />
                </View>
                <Text style={styles.helperText}>
                  Share this code so developers can join.
                </Text>
              </View>
            )}
          </>
        ) : (
          <>
            <Field
              label="Invitation code"
              value={p.inviteCode}
              onChangeText={p.setInviteCode}
              placeholder="K 7 P 2 Q X"
              autoCapitalize="characters"
            />
            <Text
              style={[styles.helperText, { marginTop: -6, marginBottom: 22 }]}
            >
              Ask your project Manager for the 6-character code.
            </Text>
            {!!p.error && <Text style={styles.errorText}>{p.error}</Text>}
            <Button
              title="Join Project"
              onPress={p.onJoin}
              style={styles.fullButton}
            />
          </>
        )}
      </ScrollView>
    </>
  );
}
