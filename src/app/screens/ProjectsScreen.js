import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Button, RoleBadge, SectionLabel } from "../components/UI";
import { styles } from "../constants/theme";

export default function ProjectsScreen({
  user,
  projects,
  onCreate,
  onJoin,
  onLogout,
  onOpen,
}) {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.projectsHeading}>
        <View>
          <Text style={styles.welcome}>
            Welcome back, {user?.name.split(" ")[0]}
          </Text>
          <Text style={styles.pageTitle}>Projects</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={onLogout}
          style={styles.logoutButton}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </View>
      <View style={styles.projectActions}>
        <Button
          compact
          title="＋ Create Project"
          onPress={onCreate}
          style={styles.flexButton}
        />
        <Button
          compact
          secondary
          title="Join with Code"
          onPress={onJoin}
          style={styles.flexButton}
        />
      </View>
      <SectionLabel style={styles.projectSectionLabel}>
        YOUR PROJECTS
      </SectionLabel>
      {projects.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No projects yet</Text>
          <Text style={styles.helperText}>
            Create one or join with a code to get started.
          </Text>
        </View>
      ) : (
        projects.map((project) => {
          const membership = project.members.find(
            (member) => member.userId === user.id,
          );
          const percent = project.tasks.length
            ? Math.round(
                (project.tasks.filter((task) => task.status === "Done").length /
                  project.tasks.length) *
                  100,
              )
            : 0;
          return (
            <Pressable
              key={project.id}
              onPress={() => onOpen(project)}
              style={({ pressed }) => [
                styles.projectCard,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.cardTitleRow}>
                <Text numberOfLines={1} style={styles.projectName}>
                  {project.name}
                </Text>
                <RoleBadge role={membership?.role || "Developer"} />
              </View>
              <Text style={styles.projectDeadline}>
                Deadline {project.deadline}
              </Text>
              <View style={styles.progressRow}>
                <View style={styles.progressTrack}>
                  <View
                    style={[styles.progressFill, { width: `${percent}%` }]}
                  />
                </View>
                <Text style={styles.progressPercent}>{percent}%</Text>
              </View>
            </Pressable>
          );
        })
      )}
    </ScrollView>
  );
}
