import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import {
  Button,
  Header,
  PriorityBadge,
  RoleBadge,
  SectionLabel,
} from "../components/UI";
import { STATUSES } from "../constants/workflow";
import { PEOPLE } from "../data/mockData";
import { styles } from "../constants/theme";

export default function ProjectBoardScreen(p) {
  const { project } = p;
  return (
    <>
      <View style={styles.boardHeader}>
        <Header
          title={project.name}
          onBack={p.onBack}
          right={<RoleBadge role={p.role} />}
        />
        <View style={styles.completionRow}>
          <Text style={styles.completionLabel}>Project completion</Text>
          <Text style={styles.completionValue}>
            {p.doneCount} of {project.tasks.length} tasks · {p.progress}%
          </Text>
        </View>
        <View style={[styles.progressTrack, { marginHorizontal: 20 }]}>
          <View style={[styles.progressFill, { width: `${p.progress}%` }]} />
        </View>
      </View>
      <View style={styles.boardTabs}>
        {["Board", "Team"].map((tab) => (
          <Pressable
            key={tab}
            accessibilityRole="tab"
            accessibilityState={{ selected: p.tab === tab }}
            onPress={() => p.onTabChange(tab)}
            style={styles.boardTab}
          >
            <Text
              style={[
                styles.boardTabText,
                p.tab === tab && styles.boardTabTextActive,
              ]}
            >
              {tab}
            </Text>
            {p.tab === tab && <View style={styles.boardTabUnderline} />}
          </Pressable>
        ))}
      </View>
      {p.tab === "Board" ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.kanbanScroll}
        >
          {STATUSES.map((status) => {
            const tasks = project.tasks.filter(
              (task) => task.status === status,
            );
            return (
              <View key={status} style={styles.kanbanColumn}>
                <View style={styles.columnHeading}>
                  <Text style={styles.columnTitle}>{status}</Text>
                  <Text style={styles.columnCount}>{tasks.length}</Text>
                </View>
                {tasks.length === 0 ? (
                  <View style={styles.noTasks}>
                    <Text style={styles.noTasksText}>No tasks</Text>
                  </View>
                ) : (
                  tasks.map((task) => {
                    const person = PEOPLE[task.assignee] || {
                      name: "Unassigned",
                      initials: "?",
                    };
                    const ownTask = task.assignee === p.user.id;
                    return (
                      <Pressable
                        key={task.id}
                        onPress={() => p.onOpenTask(task)}
                        style={({ pressed }) => [
                          styles.taskCard,
                          ownTask &&
                            p.role === "Developer" &&
                            styles.ownTaskCard,
                          pressed && styles.pressed,
                        ]}
                      >
                        {ownTask && p.role === "Developer" && (
                          <Text style={styles.yourTask}>YOUR TASK</Text>
                        )}
                        <Text style={styles.taskTitle} numberOfLines={2}>
                          {task.title}
                        </Text>
                        <View style={styles.taskPriorityRow}>
                          <PriorityBadge priority={task.priority} />
                          {task.updateRequested && (
                            <View style={styles.requestTag}>
                              <Text style={styles.requestTagText}>
                                Update requested
                              </Text>
                            </View>
                          )}
                        </View>
                        <View style={styles.taskMeta}>
                          <View style={styles.avatarSmall}>
                            <Text style={styles.avatarSmallText}>
                              {person.initials}
                            </Text>
                          </View>
                          <Text numberOfLines={1} style={styles.taskAssignee}>
                            {person.name.split(" ").slice(0, 2).join(" ")}
                          </Text>
                        </View>
                        <Text style={styles.taskDue}>Due {task.deadline}</Text>
                      </Pressable>
                    );
                  })
                )}
              </View>
            );
          })}
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={styles.teamContent}>
          {p.role === "Manager" && (
            <View style={styles.inviteCard}>
              <View style={styles.inviteTop}>
                <View>
                  <Text style={styles.inviteLabel}>Invitation code</Text>
                  <Text style={styles.inviteCode}>{project.code}</Text>
                </View>
                <Button
                  title="Copy"
                  secondary
                  compact
                  onPress={() => p.onCopy(project.code)}
                />
              </View>
              <Text style={styles.helperText}>
                Share this code so developers can join.
              </Text>
            </View>
          )}
          <SectionLabel style={styles.membersLabel}>
            MEMBERS ({project.members.length})
          </SectionLabel>
          {project.members.map((member) => {
            const person =
              PEOPLE[member.userId] ||
              (member.userId === p.user.id
                ? p.user
                : { name: "Team member", initials: "?" });
            const count = project.tasks.filter(
              (task) => task.assignee === member.userId,
            ).length;
            return (
              <View key={member.userId} style={styles.memberCard}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{person.initials}</Text>
                </View>
                <View style={styles.memberInfo}>
                  <Text style={styles.memberName}>{person.name}</Text>
                  <Text style={styles.memberTasks}>
                    {count} {count === 1 ? "task" : "tasks"} assigned
                  </Text>
                </View>
                <RoleBadge role={member.role} />
              </View>
            );
          })}
        </ScrollView>
      )}
      {p.role === "Manager" && p.tab === "Board" && (
        <Button
          title="＋ Add Task"
          onPress={p.onAddTask}
          style={styles.floatingButton}
        />
      )}
    </>
  );
}
