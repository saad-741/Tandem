import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Share,
  StatusBar,
  Text,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import * as Clipboard from "expo-clipboard";
import { styles, colors } from "../constants/theme";
import { PEOPLE, SEED_PROJECTS } from "../data/mockData";
import AuthScreen from "../screens/AuthScreen";
import ProjectsScreen from "../screens/ProjectsScreen";
import ProjectFormScreen from "../screens/ProjectFormScreen";
import ProjectBoardScreen from "../screens/ProjectBoardScreen";
import TaskDetailScreen from "../screens/TaskDetailScreen";
import CreateTaskScreen from "../screens/CreateTaskScreen";

export default function AppNavigator() {
  const [screen, setScreen] = useState("auth");
  const [history, setHistory] = useState([]);
  const [mode, setMode] = useState("Log In");
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState(SEED_PROJECTS);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [activeTaskId, setActiveTaskId] = useState(null);
  const [boardTab, setBoardTab] = useState("Board");
  const [projectMode, setProjectMode] = useState("Create");
  const [createdCode, setCreatedCode] = useState("");
  const [sharedCode, setSharedCode] = useState("");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("saad@gmail.com");
  const [authPassword, setAuthPassword] = useState("tandem123");
  const [authError, setAuthError] = useState("");
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [projectStart, setProjectStart] = useState("05 Dec 2026");
  const [projectDeadline, setProjectDeadline] = useState("18 Dec 2026");
  const [inviteCode, setInviteCode] = useState("");
  const [projectError, setProjectError] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskAssignee, setTaskAssignee] = useState("");
  const [taskPriority, setTaskPriority] = useState("Medium");
  const [taskDeadline, setTaskDeadline] = useState("18 Dec 2026");
  const [taskError, setTaskError] = useState("");
  const [updateText, setUpdateText] = useState("");
  const [toast, setToast] = useState("");

  const project = projects.find((item) => item.id === activeProjectId);
  const task = project?.tasks.find((item) => item.id === activeTaskId);
  const role =
    project?.members.find((member) => member.userId === user?.id)?.role ||
    "Developer";
  const myProjects = projects.filter((item) =>
    item.members.some((member) => member.userId === user?.id),
  );
  const developers =
    project?.members
      .filter((member) => member.role === "Developer")
      .map(
        (member) =>
          PEOPLE[member.userId] || (member.userId === user?.id ? user : null),
      )
      .filter(Boolean) || [];
  const doneCount =
    project?.tasks.filter((item) => item.status === "Done").length || 0;
  const progress = project?.tasks.length
    ? Math.round((doneCount / project.tasks.length) * 100)
    : 0;

  function navigate(next) {
    setHistory((previous) => [...previous, screen]);
    setScreen(next);
  }
  function back() {
    const previous = history[history.length - 1];
    setHistory((items) => items.slice(0, -1));
    setScreen(previous || "projects");
  }
  function toastMessage(message) {
    setToast(message);
    setTimeout(() => setToast(""), 2200);
  }
  function login() {
    setAuthError("");
    const email = authEmail.trim().toLowerCase();
    if (
      !email ||
      !authPassword.trim() ||
      (mode === "Sign Up" && !authName.trim())
    ) {
      setAuthError("Complete the required fields to continue.");
      return;
    }
    const demoUser = Object.values(PEOPLE).find(
      (person) => person.email === email,
    );
    if (mode === "Log In" && !demoUser) {
      setAuthError("Use a demo email address to continue.");
      return;
    }
    if (mode === "Log In" && authPassword !== "tandem123") {
      setAuthError("Incorrect password. Use the demo password shown below.");
      return;
    }
    if (
      mode === "Sign Up" &&
      Object.values(PEOPLE).some((person) => person.email === email)
    ) {
      setAuthError(
        "An account with this email already exists. Log in instead.",
      );
      return;
    }
    const name = authName.trim();
    const nextUser =
      mode === "Sign Up"
        ? {
            id: `user-${Date.now()}`,
            name,
            email,
            initials: name
              .split(/\s+/)
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase(),
          }
        : demoUser;
    setUser(nextUser);
    setScreen("projects");
    setHistory([]);
  }
  function logout() {
    setUser(null);
    setScreen("auth");
    setHistory([]);
    setMode("Log In");
    setAuthError("");
  }
  function openProject(nextProject) {
    setActiveProjectId(nextProject.id);
    setBoardTab("Board");
    setScreen("board");
    setHistory(["projects"]);
  }
  function openTask(nextTask) {
    setActiveTaskId(nextTask.id);
    setUpdateText("");
    navigate("task");
  }
  function startProjectForm(nextMode) {
    setProjectMode(nextMode);
    setCreatedCode("");
    setProjectError("");
    setInviteCode("");
    if (nextMode === "Create") {
      setProjectName("");
      setProjectDescription("");
    }
    setScreen("projectForm");
    setHistory(["projects"]);
  }
  function createProject() {
    setProjectError("");
    if (
      !projectName.trim() ||
      !projectStart.trim() ||
      !projectDeadline.trim()
    ) {
      setProjectError("Add a project name, start date and deadline.");
      return;
    }
    const usedCodes = new Set(projects.map((item) => item.code));
    let code = "";
    do {
      code = Math.random()
        .toString(36)
        .slice(2, 8)
        .padEnd(6, "0")
        .toUpperCase();
    } while (usedCodes.has(code));
    const created = {
      id: `project-${Date.now()}`,
      name: projectName.trim(),
      description: projectDescription.trim(),
      startDate: projectStart.trim(),
      deadline: projectDeadline.trim(),
      code,
      members: [{ userId: user.id, role: "Manager" }],
      tasks: [],
    };
    setProjects((items) => [created, ...items]);
    setCreatedCode(code);
    setActiveProjectId(created.id);
  }
  function joinProject() {
    setProjectError("");
    const code = inviteCode.replace(/\s/g, "").toUpperCase();
    const match = projects.find((item) => item.code.toUpperCase() === code);
    if (!match) {
      setProjectError("Project not found. Check the 6-character code.");
      return;
    }
    if (match.members.some((member) => member.userId === user.id)) {
      setProjectError("You are already a member of this project.");
      return;
    }
    setProjects((items) =>
      items.map((item) =>
        item.id === match.id
          ? {
              ...item,
              members: [
                ...item.members,
                { userId: user.id, role: "Developer" },
              ],
            }
          : item,
      ),
    );
    setActiveProjectId(match.id);
    setBoardTab("Board");
    setScreen("board");
    setHistory(["projects"]);
  }
  function updateTask(taskId, changes) {
    setProjects((items) =>
      items.map((item) =>
        item.id === activeProjectId
          ? {
              ...item,
              tasks: item.tasks.map((current) =>
                current.id === taskId ? { ...current, ...changes } : current,
              ),
            }
          : item,
      ),
    );
  }
  function createTask() {
    setTaskError("");
    if (
      !taskTitle.trim() ||
      !taskDescription.trim() ||
      !taskAssignee ||
      !taskDeadline.trim()
    ) {
      setTaskError("Complete each field and choose a developer.");
      return;
    }
    const created = {
      id: `task-${Date.now()}`,
      title: taskTitle.trim(),
      description: taskDescription.trim(),
      assignee: taskAssignee,
      priority: taskPriority,
      deadline: taskDeadline.trim(),
      status: "To Do",
      updates: [],
    };
    setProjects((items) =>
      items.map((item) =>
        item.id === activeProjectId
          ? { ...item, tasks: [...item.tasks, created] }
          : item,
      ),
    );
    setTaskTitle("");
    setTaskDescription("");
    setTaskAssignee("");
    setTaskPriority("Medium");
    setTaskDeadline("18 Dec 2026");
    setScreen("board");
    setHistory(["projects"]);
  }
  function submitUpdate() {
    if (!task || !updateText.trim()) return;
    const date = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    updateTask(task.id, {
      updates: [
        ...(task.updates || []),
        { id: `update-${Date.now()}`, text: updateText.trim(), date },
      ],
      updateRequested: false,
    });
    setUpdateText("");
    toastMessage("Progress update submitted");
  }
  async function shareCode(code) {
    try {
      await Share.share({
        message: `Join my Tandem project with invitation code ${code}`,
      });
      setSharedCode(code);
    } catch {
      toastMessage(`Invitation code: ${code}`);
    }
  }
  async function copyCode(code) {
    await Clipboard.setStringAsync(code);
    toastMessage("Invitation code copied");
  }

  let content;
  if (screen === "auth")
    content = (
      <AuthScreen
        mode={mode}
        onModeChange={(value) => {
          setMode(value);
          setAuthError("");
        }}
        name={authName}
        setName={setAuthName}
        email={authEmail}
        setEmail={setAuthEmail}
        password={authPassword}
        setPassword={setAuthPassword}
        error={authError}
        onSubmit={login}
        onToggleMode={() => {
          setMode(mode === "Log In" ? "Sign Up" : "Log In");
          setAuthError("");
        }}
      />
    );
  else if (screen === "projects")
    content = (
      <ProjectsScreen
        user={user}
        projects={myProjects}
        onCreate={() => startProjectForm("Create")}
        onJoin={() => startProjectForm("Join")}
        onLogout={logout}
        onOpen={openProject}
      />
    );
  else if (screen === "projectForm")
    content = (
      <ProjectFormScreen
        mode={projectMode}
        onModeChange={(value) => {
          setProjectMode(value);
          setCreatedCode("");
          setProjectError("");
        }}
        onBack={back}
        name={projectName}
        setName={setProjectName}
        description={projectDescription}
        setDescription={setProjectDescription}
        start={projectStart}
        setStart={setProjectStart}
        deadline={projectDeadline}
        setDeadline={setProjectDeadline}
        error={projectError}
        onCreate={createProject}
        createdCode={createdCode}
        sharedCode={sharedCode}
        onShare={shareCode}
        inviteCode={inviteCode}
        setInviteCode={(value) =>
          setInviteCode(value.toUpperCase().replace(/\s/g, "").slice(0, 6))
        }
        onJoin={joinProject}
      />
    );
  else if (screen === "board" && project)
    content = (
      <ProjectBoardScreen
        project={project}
        user={user}
        role={role}
        progress={progress}
        doneCount={doneCount}
        tab={boardTab}
        onTabChange={setBoardTab}
        onBack={() => {
          setScreen("projects");
          setHistory([]);
        }}
        onOpenTask={openTask}
        onAddTask={() => {
          setTaskError("");
          setTaskTitle("");
          setTaskDescription("");
          setTaskAssignee("");
          setTaskPriority("Medium");
          setTaskDeadline("18 Dec 2026");
          navigate("createTask");
        }}
        sharedCode={sharedCode}
        onShare={shareCode}
        onCopy={copyCode}
      />
    );
  else if (screen === "task" && task && project) {
    const assignedToMe = task.assignee === user.id;
    content = (
      <TaskDetailScreen
        task={task}
        role={role}
        canEdit={role === "Manager" || assignedToMe}
        assignedToMe={assignedToMe}
        updateText={updateText}
        setUpdateText={setUpdateText}
        onBack={back}
        onStatus={(status) => updateTask(task.id, { status })}
        onRequestUpdate={() => {
          updateTask(task.id, { updateRequested: true });
          toastMessage("Update requested");
        }}
        onSubmitUpdate={submitUpdate}
      />
    );
  } else if (screen === "createTask" && project)
    content = (
      <CreateTaskScreen
        title={taskTitle}
        setTitle={setTaskTitle}
        description={taskDescription}
        setDescription={setTaskDescription}
        developers={developers}
        assignee={taskAssignee}
        setAssignee={setTaskAssignee}
        priority={taskPriority}
        setPriority={setTaskPriority}
        deadline={taskDeadline}
        setDeadline={setTaskDeadline}
        error={taskError}
        onBack={back}
        onSave={createTask}
      />
    );
  else
    content = (
      <ProjectsScreen
        user={user}
        projects={myProjects}
        onCreate={() => startProjectForm("Create")}
        onJoin={() => startProjectForm("Join")}
        onLogout={logout}
        onOpen={openProject}
      />
    );

  return (
    <SafeAreaProvider>
      <View style={styles.app}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.bg} />
        <SafeAreaView style={styles.app} edges={["top", "bottom"]}>
          <KeyboardAvoidingView
            style={styles.app}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
          >
            {content}
            {!!toast && (
              <View pointerEvents="none" style={styles.toast}>
                <Text style={styles.toastText}>{toast}</Text>
              </View>
            )}
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}
