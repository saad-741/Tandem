# Tandem

Tandem is a static-data React Native and Expo prototype for small software teams. It includes the Manager and Developer workflows from the project brief. All accounts, projects, tasks, invitation codes, statuses, and progress updates are held in local React state; there is no API, Firebase, or backend.

## Run the app

```bash
npm install
npm start
```

Scan the Expo Go QR code, or run `npm run android` / `npm run ios` with a device or simulator available.

## Demo sign-in

- Manager: select **Manager**, use `saad@example.com`.
- Developer: select **Developer**, use `ayesha@example.com`.
- Demo password: `tandem123`.

The seeded projects include both roles. To try joining, use an invitation code shown on a Manager's Project Board under **Team**. New projects generate a six-character code. App changes are kept in memory for the current run.

## Main flows

- Sign up or log in, then open a project or create/join one.
- Open **Board** to browse the five horizontally scrolling task columns, or **Team** to see roles, assigned task counts, and the Manager's invitation code.
- Managers can create tasks and request updates. Developers can change status and submit progress on tasks assigned to them.
- Task status, updates, projects, and membership changes are local mock state and reset when the app restarts.
