import React, { useState } from "react";
import { ScrollView, Text, Pressable, View } from "react-native";
import { Button, Field, Header } from "../components/UI";
import { PRIORITIES } from "../constants/workflow";
import { styles } from "../constants/theme";

export default function CreateTaskScreen(p) {
  const [assigneePickerOpen, setAssigneePickerOpen] = useState(false);
  const selectedDeveloper = p.developers.find(
    (person) => person.id === p.assignee,
  );
  return (
    <>
      <Header title="Add Task" onBack={p.onBack} />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Field
          label="Title"
          value={p.title}
          onChangeText={p.setTitle}
          placeholder="Task title"
        />
        <Field
          label="Description"
          value={p.description}
          onChangeText={p.setDescription}
          placeholder="Describe what needs to be done"
          multiline
        />
        <Text style={styles.fieldLabel}>Assign to</Text>
        {p.developers.length === 0 ? (
          <Text style={styles.helperText}>
            Add a Developer to the project using the invitation code first.
          </Text>
        ) : (
          <>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: assigneePickerOpen }}
              onPress={() => setAssigneePickerOpen((value) => !value)}
              style={styles.selectField}
            >
              <Text
                style={[
                  styles.selectValue,
                  !selectedDeveloper && styles.selectPlaceholder,
                ]}
              >
                {selectedDeveloper
                  ? selectedDeveloper.name.split(" ").slice(0, 2).join(" ")
                  : "Choose a developer"}
              </Text>
              <Text style={styles.selectChevron}>
                {assigneePickerOpen ? "⌃" : "⌄"}
              </Text>
            </Pressable>
            {assigneePickerOpen && (
              <View style={styles.selectOptions}>
                {p.developers.map((person) => (
                  <Pressable
                    key={person.id}
                    onPress={() => {
                      p.setAssignee(person.id);
                      setAssigneePickerOpen(false);
                    }}
                    style={[
                      styles.selectOption,
                      p.assignee === person.id && styles.selectOptionSelected,
                    ]}
                  >
                    <Text style={styles.selectOptionText}>{person.name}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </>
        )}
        <Text style={styles.fieldLabel}>Priority</Text>
        <View style={styles.priorityOptions}>
          {PRIORITIES.map((priority) => (
            <Pressable
              key={priority}
              onPress={() => p.setPriority(priority)}
              style={[
                styles.priorityOption,
                p.priority === priority && styles.choiceChipSelected,
              ]}
            >
              <Text
                style={[
                  styles.choiceChipText,
                  p.priority === priority && styles.choiceChipTextSelected,
                ]}
              >
                {priority}
              </Text>
            </Pressable>
          ))}
        </View>
        <Field
          label="Deadline"
          value={p.deadline}
          onChangeText={p.setDeadline}
          placeholder="18 Dec 2026"
        />
        {!!p.error && <Text style={styles.errorText}>{p.error}</Text>}
        <Button
          title="Save"
          onPress={p.onSave}
          disabled={!p.developers.length}
          style={styles.fullButton}
        />
      </ScrollView>
    </>
  );
}
