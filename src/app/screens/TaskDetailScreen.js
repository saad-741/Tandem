import React from "react";
import { ScrollView, Text, View } from "react-native";
import {
  Button,
  Field,
  Header,
  PriorityBadge,
  RoleBadge,
  SectionLabel,
} from "../components/UI";
import { STATUSES } from "../constants/workflow";
import { PEOPLE } from "../data/mockData";
import { styles } from "../constants/theme";

export default function TaskDetailScreen(p) {
  const person = PEOPLE[p.task.assignee] || {
    name: "Unassigned",
    initials: "?",
  };
  return (
    <>
      <Header
        title="Task Detail"
        onBack={p.onBack}
        right={<RoleBadge role={p.role} />}
      />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.detailTitle}>{p.task.title}</Text>
        <View style={styles.taskPriorityRow}>
          <PriorityBadge priority={p.task.priority} />
          {p.task.updateRequested && (
            <View style={styles.requestTag}>
              <Text style={styles.requestTagText}>Update requested</Text>
            </View>
          )}
        </View>
        <View style={styles.detailCard}>
          <Text style={styles.detailDescription}>{p.task.description}</Text>
          <View style={styles.detailMetaLine}>
            <View style={styles.avatarSmall}>
              <Text style={styles.avatarSmallText}>{person.initials}</Text>
            </View>
            <Text style={styles.detailMetaText}>
              {person.name} · Due {p.task.deadline}
            </Text>
          </View>
        </View>
        <SectionLabel style={styles.sectionGap}>MOVE TO</SectionLabel>
        <View style={styles.statusButtons}>
          {STATUSES.map((status) => (
            <Button
              key={status}
              compact
              title={status}
              secondary={p.task.status !== status}
              disabled={!p.canEdit}
              onPress={() => p.onStatus(status)}
              style={
                p.task.status === status
                  ? {
                      backgroundColor: "#2449D8",
                      borderColor: "#2449D8",
                      borderRadius: 20,
                      minHeight: 36,
                      paddingHorizontal: 11,
                    }
                  : { borderRadius: 20, minHeight: 36, paddingHorizontal: 11 }
              }
            />
          ))}
        </View>
        {!p.canEdit && (
          <Text style={styles.helperText}>
            Only the assigned Developer or project Manager can change this task.
          </Text>
        )}
        <SectionLabel style={styles.sectionGap}>PROGRESS UPDATES</SectionLabel>
        {(p.task.updates || []).length === 0 ? (
          <Text style={styles.noUpdates}>No updates yet</Text>
        ) : (
          p.task.updates.map((update) => (
            <View key={update.id} style={styles.updateCard}>
              <Text style={styles.updateText}>{update.text}</Text>
              <Text style={styles.updateDate}>{update.date}</Text>
            </View>
          ))
        )}
        {p.role === "Manager" ? (
          <Button
            title={
              p.task.updateRequested ? "Update requested" : "Request Update"
            }
            secondary
            disabled={p.task.updateRequested}
            onPress={p.onRequestUpdate}
            style={styles.fullButton}
          />
        ) : p.assignedToMe ? (
          <>
            <Field
              label="What did you complete?"
              value={p.updateText}
              onChangeText={p.setUpdateText}
              placeholder="Type your update here"
              multiline
            />
            <Button
              title="Submit Update"
              onPress={p.onSubmitUpdate}
              disabled={!p.updateText.trim()}
              style={styles.fullButton}
            />
          </>
        ) : (
          <Text style={styles.helperText}>
            Only the assigned Developer can submit progress updates.
          </Text>
        )}
      </ScrollView>
    </>
  );
}
