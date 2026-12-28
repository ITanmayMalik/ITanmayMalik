![Tanmay Malik — Android and full-stack developer, founder of The NOX Projects](./tanmay.png)

[LinkedIn](https://www.linkedin.com/in/tanmaymalik/) · [Design portfolio](https://www.noxstdio.com/portfolio) · [Get in touch](https://thenoxprojects.com/contact/)

I’m Tanmay, an Android and full-stack developer based in Alberta. I founded **The NOX Projects** to bring my work in software, design and streetwear under one roof. I design the interfaces, write the code and run the products that my customers use.

I work primarily with **Kotlin, Jetpack Compose and Room** on Android, and **TypeScript, React, Node.js and Firebase** across the web and backend.

## The NOX portfolio

<table>
<tr>
<td width="50%" valign="top">
<img src="./brands/projects.svg" width="48" alt="">
<h3>The NOX Projects</h3>
<p>The company I founded and the front door to all three ventures. I built the site to help visitors find the right team for a design brief, a workspace or a clothing drop.</p>
<a href="https://thenoxprojects.com/">Meet the company</a> · <a href="https://github.com/ITanmayMalik/TheNOXProjects">Source</a>
</td>
<td width="50%" valign="top">
<img src="./brands/studio.svg" width="48" alt="">
<h3>NOX Studio</h3>
<p>My design and development studio. I create brand identities, websites and custom software. The portfolio includes interactive previews so clients can try a design before we talk.</p>
<a href="https://www.noxstdio.com/portfolio">Explore the portfolio</a> · <a href="https://github.com/ITanmayMalik/NOXStudio">Source</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<img src="./brands/archive.svg" width="48" alt="">
<h3>NOX Archive</h3>
<p>A shared workspace for Android and web. I built the sync logic that keeps documents, tasks and sprint boards consistent when people edit the same project on different devices.</p>
<a href="https://noxarchive.ca/overview/">Tour the workspace</a> · <a href="https://github.com/ITanmayMalik/NOXArchive">Source</a>
</td>
<td width="50%" valign="top">
<img src="./brands/afterhours.png" width="48" alt="">
<h3>NOX Afterhours</h3>
<p>My independent Calgary streetwear and activewear label. I built the storefront around limited releases, from waitlists and restock alerts to checkout, shipping and order history.</p>
<a href="https://www.noxafterhours.com/">Visit the label</a> · <a href="https://github.com/ITanmayMalik/NOXAfterhours">Source</a>
</td>
</tr>
</table>

## Android apps

### [Olive Branch](https://github.com/ITanmayMalik/OliveBranch) · Android, Wear OS and web

Olive Branch helps people experiencing domestic violence make a safety plan and stay connected with trusted contacts. I worked on the private workspace, calling experience and **Quick Exit**, which returns someone to an everyday cover screen.

A detail I cared about was keeping Quick Exit within reach even when a call takes over the screen. I wrote Compose tests for incoming, active and minimized calls, including checks that someone using **200% text size** can still decline or end a call.

[Take the guided tour](https://yourolivebranch.ca/tour/) · [Read the accessibility tests](https://github.com/ITanmayMalik/OliveBranch/blob/main/app/src/test/java/com/olive/app/ui/users/shared/messaging/CallQuickExitUiTest.kt)

### [Tan’s Fitness App](https://github.com/ITanmayMalik/TansFitnessApp) · Kotlin, Compose and Room

I built a home workout coach for women in perimenopause and postmenopause, with animated demonstrations and guidance in English and Hinglish. The planner adapts to the time, equipment and movement range a person has available. If a movement restriction rules out an exercise, the planner can shorten the session instead of forcing a replacement.

[Explore the planning engine](https://github.com/ITanmayMalik/TansFitnessApp/tree/main/app/src/main/java/com/alderrhythm/app/engine) · [Read the workout tests](https://github.com/ITanmayMalik/TansFitnessApp/blob/main/app/src/test/java/com/alderrhythm/app/engine/WorkoutPreferencesTest.kt)

## A closer look at NOX Archive

**What happens if you assign a task to a sprint on your phone while a teammate deletes that sprint on the web?**

I built a three-way merge that compares your edits, the last synced version and the latest server copy. Once it combines the changes, it checks each task against the remaining sprints. If a sprint disappeared, its tasks return to the backlog so the team can still find them.

[Read the merge logic](https://github.com/ITanmayMalik/NOXArchive/blob/main/app/src/main/kotlin/com/tldr/workspace/core/sync/WorkspaceMerge.kt) · [See the sync tests](https://github.com/ITanmayMalik/NOXArchive/blob/main/app/src/androidTest/kotlin/com/tldr/workspace/core/sync/FirebaseWorkspaceSyncTest.kt)

---

**Let’s work together.** [Message me on LinkedIn](https://www.linkedin.com/in/tanmaymalik/) about Android or full-stack opportunities, or [send a project brief to NOX Studio](https://www.noxstdio.com/contact).
