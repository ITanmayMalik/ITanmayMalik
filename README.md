~~~
+--[+]--------------------------------------------------------[+]--+
|  +-+                                                        +-+  |
|                                                                  |
|   +---------+                         _  _         .-'''-.       |
|   | TTTTTTT |               _  _       \/         /:::::::\      |
|   |    T    |                \/                   \:::::::/      |
|   | M  T  M |                        /\      /\    '-...-'       |
|   | M\   /M |        /\        /\   /  \_   /: \       /\        |
|   | M \V/ M |    _  /  \  _   /  \_/.:   \_/::  \_    /: \       |
|   +---------+   / \/    \/ \_/   /:::  .  /:::.   \__/::  \_     |
|            ____/ .  .   /   .   /:::..    .    .    /:::.   \    |
|     .---'''   .    .---'  ~  ~ ~    ~ ~ ~  ~ ~     .   ~ ~ ~     |
|  +-+                                                        +-+  |
+--[+]--------------------------------------------------------[+]--+
~~~

# Tanmay Malik

**Android & full-stack developer** / Founder of [The NOX Projects](https://thenoxprojects.com/) / Alberta, Canada

[LinkedIn](https://www.linkedin.com/in/tanmaymalik/) / [Portfolio](https://www.noxstdio.com/portfolio) / [Contact](https://thenoxprojects.com/contact/)

I build apps for phones, watches and the web. I like the questions that come up when a design meets everyday life. Can someone reach the exit button with their text size doubled? Where should a task go if two teammates change the plan at once?

- **Android** / Kotlin, Jetpack Compose, Room, Wear OS
- **Web and backend** / TypeScript, React, Node.js, Firebase

## The NOX Projects

~~~
+--[ 01 ]-------------------------------------/\----/\_/\---[+]--+
~~~

I founded The NOX Projects in Alberta. These are the three ventures I run and the company site that brings them together.

| Visit | What I built | Latest push |
| --- | --- | --- |
| [The NOX Projects](https://thenoxprojects.com/) | A guide to the company, its ventures and partnerships. | [28 Dec 2026](https://github.com/ITanmayMalik/TheNOXProjects) |
| [NOX Studio](https://www.noxstdio.com/portfolio) | A design portfolio with interactive previews and custom quote requests. | [28 Dec 2026](https://github.com/ITanmayMalik/NOXStudio) |
| [NOX Archive](https://noxarchive.ca/overview/) | Documents, sprint boards and team chat across Android and web. | [28 Dec 2026](https://github.com/ITanmayMalik/NOXArchive) |
| [NOX Afterhours](https://www.noxafterhours.com/) | A Calgary streetwear storefront with drop alerts, checkout and order history. | [28 Dec 2026](https://github.com/ITanmayMalik/NOXAfterhours) |

## Android apps

~~~
+--[ 02 ]-------------------------------------/\----/\_/\---[+]--+
~~~

### [Olive Branch](https://github.com/ITanmayMalik/OliveBranch) / Personal safety

Olive Branch helps people experiencing domestic violence make a safety plan and stay connected with trusted contacts. I worked on the private workspace, calling experience and **Quick Exit**, which returns someone to an everyday cover screen.

I wanted Quick Exit to remain within reach even when a call takes over the screen. I wrote Compose tests for incoming, active and minimized calls, including checks that someone using **200% text size** can still decline or end a call.

[Take the guided tour](https://yourolivebranch.ca/tour/) / [Read the accessibility tests](https://github.com/ITanmayMalik/OliveBranch/blob/main/app/src/test/java/com/olive/app/ui/users/shared/messaging/CallQuickExitUiTest.kt)

### [Tan's Fitness App](https://github.com/ITanmayMalik/TansFitnessApp) / Adaptive training

I built a home workout coach for women in perimenopause and postmenopause, with animated demonstrations and guidance in English and Hinglish. The planner adapts to available time, equipment and movement limits. If a restriction rules out an exercise, the planner can shorten the session.

[Explore the planning engine](https://github.com/ITanmayMalik/TansFitnessApp/tree/main/app/src/main/java/com/alderrhythm/app/engine) / [Read the workout tests](https://github.com/ITanmayMalik/TansFitnessApp/blob/main/app/src/test/java/com/alderrhythm/app/engine/WorkoutPreferencesTest.kt)

## Engineering notes

~~~
+--[ 03 ]-------------------------------------/\----/\_/\---[+]--+
~~~

### Where does a task go when its sprint disappears?

In **NOX Archive**, you can assign a task to a sprint on your phone while a teammate deletes that sprint on the web. I built a three-way merge that compares your edits, the last synced version and the latest server copy. After merging, it checks each task against the remaining sprints. If a sprint disappeared, its tasks return to the backlog.

[Read the merge logic](https://github.com/ITanmayMalik/NOXArchive/blob/main/app/src/main/kotlin/com/tldr/workspace/core/sync/WorkspaceMerge.kt) / [See the sync tests](https://github.com/ITanmayMalik/NOXArchive/blob/main/app/src/androidTest/kotlin/com/tldr/workspace/core/sync/FirebaseWorkspaceSyncTest.kt)

## Contribution activity

~~~
+--[ 04 ]-------------------------------------/\----/\_/\---[+]--+
~~~

**2,186 contributions** on **77 active days** across 26 complete weeks.

28 Jun 2026 to 26 Dec 2026

~~~
     Weekly volume                      Peak: 497
                                                     /\
                                                     ..
                                                     ..
                                             /\/\    ..
                                         /\/\::::    ::
                                         ::::::::/\/\::/\
     /\/\                    /\/\/\/\/\/\::::::::::::::::
     ----------------------------------------------------
Sun  : : . . . . . . . . . . . . : . : . o : : O : . O o
Mon  . . . . . . . . . . . . . : . : : : : o : : : : o :
Tue  . . . . . . . . . . . . . . . : : : o O o O o . : :
Wed  : . . . . . . . . . . . . . . . : : o o : : : . # :
Thu  : . . . . . . . . . . . : : : : : . : . : : : : # :
Fri  . . . . . . . . . . . . . : . : : : : : o . . o : :
Sat  . . . . . . . . . . . . . : . : : : . : o : : o : :

     Less  . : o O #  More
~~~

[Explore my GitHub activity](https://github.com/ITanmayMalik?tab=overview) / [Contact NOX Studio](https://www.noxstdio.com/contact)
