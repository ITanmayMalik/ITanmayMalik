# Tanmay Malik

**Android & full-stack developer · Founder of [The NOX Projects](https://thenoxprojects.com/) · Alberta, Canada**

[LinkedIn](https://www.linkedin.com/in/tanmaymalik/) · [Portfolio](https://www.noxstdio.com/portfolio) · [Get in touch](https://thenoxprojects.com/contact/)

I build apps that people use across phones, watches and the web. Two problems I’ve worked on lately are keeping an exit button reachable at 200% text size and reconciling edits when two devices disagree about where a task belongs.

**Android** · Kotlin, Jetpack Compose, Room, Wear OS
**Web & backend** · TypeScript, React, Node.js, Firebase

## The NOX Projects

| Venture | What I built | Source |
| --- | --- | --- |
| [The NOX Projects](https://thenoxprojects.com/) | The home of my Alberta company and its three ventures. | [Company site](https://github.com/ITanmayMalik/TheNOXProjects) |
| [NOX Studio](https://www.noxstdio.com/portfolio) | A design studio portfolio with interactive site previews and custom quote requests. | [Portfolio](https://github.com/ITanmayMalik/NOXStudio) |
| [NOX Archive](https://noxarchive.ca/overview/) | A shared workspace for documents, sprint boards and team chat on Android and web. | [Workspace](https://github.com/ITanmayMalik/NOXArchive) |
| [NOX Afterhours](https://www.noxafterhours.com/) | A storefront for my Calgary streetwear label, from drop alerts to checkout and order history. | [Storefront](https://github.com/ITanmayMalik/NOXAfterhours) |

**Recent pushes** · [TheNOXProjects](https://github.com/ITanmayMalik/TheNOXProjects/commits/main/) · 28 Dec 2026  /  [NOXStudio](https://github.com/ITanmayMalik/NOXStudio/commits/main/) · 28 Dec 2026

## Android apps

### [Olive Branch](https://github.com/ITanmayMalik/OliveBranch) · Personal safety

Olive Branch helps people experiencing domestic violence make a safety plan and stay connected with trusted contacts. I worked on the private workspace, calling experience and **Quick Exit**, which returns someone to an everyday cover screen.

I wanted Quick Exit to remain within reach even when a call takes over the screen. I wrote Compose tests for incoming, active and minimized calls, including checks that someone using **200% text size** can still decline or end a call.

[Take the guided tour](https://yourolivebranch.ca/tour/) · [Read the accessibility tests](https://github.com/ITanmayMalik/OliveBranch/blob/main/app/src/test/java/com/olive/app/ui/users/shared/messaging/CallQuickExitUiTest.kt)

### [Tan’s Fitness App](https://github.com/ITanmayMalik/TansFitnessApp) · Adaptive training

I built a home workout coach for women in perimenopause and postmenopause, with animated demonstrations and guidance in English and Hinglish. The planner adapts to available time, equipment and movement limits. If a restriction rules out an exercise, the planner can shorten the session.

[Explore the planning engine](https://github.com/ITanmayMalik/TansFitnessApp/tree/main/app/src/main/java/com/alderrhythm/app/engine) · [Read the workout tests](https://github.com/ITanmayMalik/TansFitnessApp/blob/main/app/src/test/java/com/alderrhythm/app/engine/WorkoutPreferencesTest.kt)
## Engineering notes

### Where does a task go when its sprint disappears?

In **NOX Archive**, you can assign a task to a sprint on your phone while a teammate deletes that sprint on the web. I built a three-way merge that compares your edits, the last synced version and the latest server copy. After merging, it checks each task against the remaining sprints. If a sprint disappeared, its tasks return to the backlog.

[Read the merge logic](https://github.com/ITanmayMalik/NOXArchive/blob/main/app/src/main/kotlin/com/tldr/workspace/core/sync/WorkspaceMerge.kt) · [See the sync tests](https://github.com/ITanmayMalik/NOXArchive/blob/main/app/src/androidTest/kotlin/com/tldr/workspace/core/sync/FirebaseWorkspaceSyncTest.kt)
## Contribution activity

**2,186 contributions** across **77 active days** in the last 26 complete weeks.

28 Jun 2026 – 26 Dec 2026

```
Sun  ░ ░ · · · · · · · · · · · · ░ · ░ · ▒ ░ ░ ▓ ░ · ▓ ▒
Mon  · · · · · · · · · · · · · ░ · ░ ░ ░ ░ ▒ ░ ░ ░ ░ ▒ ░
Tue  · · · · · · · · · · · · · · · ░ ░ ░ ▒ ▓ ▒ ▓ ▒ · ░ ░
Wed  ░ · · · · · · · · · · · · · · · ░ ░ ▒ ▒ ░ ░ ░ · █ ░
Thu  ░ · · · · · · · · · · · ░ ░ ░ ░ ░ · ░ · ░ ░ ░ ░ █ ░
Fri  · · · · · · · · · · · · · ░ · ░ ░ ░ ░ ░ ▒ · · ▒ ░ ░
Sat  · · · · · · · · · · · · · ░ · ░ ░ ░ · ░ ▒ ░ ░ ▒ ░ ░

     Less  · ░ ▒ ▓ █  More
```

[View my GitHub activity](https://github.com/ITanmayMalik?tab=overview) · [Contact NOX Studio](https://www.noxstdio.com/contact)
