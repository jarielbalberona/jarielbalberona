---
title: "When the Agents Outran the Usage Limit"
description: "One usage limit did not cover my agent workload, so the setup switches between two accounts. What the switch costs, and what it showed about where state lives."
summary: "I run my agents under two accounts because one usage limit is not enough. Only one account can run at a time, so the whole setup has to be handed over. The handover is where I found out what lived in a session and not in the repository."
publishedDate: 2026-12-09
draft: false
featured: false
kind: practice
tags:
  - agentic-engineering
  - ai-native-engineering
  - software-delivery
  - bounded-autonomy
  - context-engineering
ogImage: /og-default.svg
---

[When the Agents Outgrew the Laptop](/notes/when-the-agents-outgrew-the-laptop/) describes moving my agents to a remote server so they could run while the laptop was closed. That removed the memory limit. It did not remove the next one, which is the usage limit on the subscription the agents run under.

This note is about what I did about that limit and what it cost. The short version: the setup now runs under two accounts, only one at a time, and moving from one to the other is a planned handover. I have done it three times in about two weeks. That is a small sample, and I have kept the conclusions to what those three switches showed.

## 1. The reason is a usage limit

A lead session and several task sessions running for most of the day use more than one subscription allows. When the allowance runs out, every session stops until it resets, including the ones that were halfway through a task.

So I pay for a second account with the same plan and the same setup. Before the first account runs out, the work moves to the second.

I am stating this plainly because the rest of the note would be dishonest without it. This is not an architecture I would choose for its own sake, and I am not recommending it. It is a response to a constraint, it has real costs, and anyone considering the same thing should read their provider's plan terms first.

## 2. Why only one account runs at a time

The obvious design is to run both accounts at once and get twice the capacity. It does not work, for one reason: sessions on different accounts cannot see or message each other.

My setup depends on a lead session that hands bounded tasks to short-lived sessions and receives their reports. If half of those sessions were on another account, the lead could not reach them. I would be back to carrying messages between agents by hand, which is the failure the server setup was meant to remove.

So the rule is that everything moves together: the lead, the task sessions, the helper session on the laptop, and the app on my phone. At any moment one account is live and the other is idle.

## 3. What is shared and what is not

Preparing the second account meant sorting everything the agents depend on into three groups. This sorting turned out to be the most useful part of the exercise.

**Shared by both accounts.** Instructions, skills, commands, and agent memory. The second account does not get a copy of these. It gets links to the originals, so there is one version and both accounts read it. Most of this already lived in the repository, as [repository-owned context](/notes/context-engineering-repository-instructions/) says it should.

**Separate per account, kept identical.** The login itself, and the settings file. Each account has its own, and the two settings files have the same content except for one path.

**Impossible to copy.** Connections to external services made through the account, notification settings on the phone, the login of the desktop app, and the browser sign-ins the laptop helper relies on. Nothing on the server can move these. They are redone by hand after every switch.

The third group is the real cost. Each item in it is state that belongs to an identity, not to the project, and I did not have a list of it until I had to move.

## 4. The handover

A switch has to start while the outgoing account still has usage left. The handover is work the agents do: each one writes down its state, closes what it has open, and confirms the result. All of that consumes allowance. An account that has already hit its limit cannot be asked to prepare anything, and the next session then starts from whatever happened to be on disk. Running out is not the signal to switch. It is the deadline that has already passed.

So I start the switch with a margin, and it follows the same steps each time.

1. **Every long-lived session writes a handover file.** The lead and the laptop helper each record what is in progress, what is waiting, and what the next session needs to know. The files live on the server next to the work, not in a conversation.
2. **Every task session is closed.** Swapping the background services does not stop sessions that are already running, so this has to be done on purpose.
3. **The services are swapped.** One command disables the old account's services, starts the new account's, and checks that the result is the expected state.
4. **The new lead resumes from the handover file.** Before doing anything else it checks the login, the repository state, the containers, messaging to the laptop helper, and the presence of the secret files. Then it waits for my confirmation.
5. **Task sessions start only when there is work for them.** Nothing is restarted just to restore the previous shape.

Step 4 ends at a person on purpose. A lead that has just changed identity and read a summary of its own previous state should not resume consequential work on its own judgment. This is the same [approval boundary](/notes/agentic-closed-loop-development/#7-bounded-autonomy) as everywhere else, applied to a restart.

## 5. Checks a machine enforces

"Only one account at a time" is easy to state and easy to break. I did not want it to depend on memory, mine or an agent's.

- **Starting one account's service stops the other.** The two are declared as conflicting, so both cannot be active.
- **The start script refuses.** The command that starts a session on the second account exits with an error while a service for the first is running.
- **The laptop checks its own account.** The helper compares a hash of the account the laptop is signed into with the one live on the server. If they differ, it stops and says so.
- **One script prints the whole state.** Logins, services, sessions, and which account each belongs to, in one table.

## 6. What the handover exposed

The switches found problems that had nothing to do with accounts.

**The runbook was already stale.** After the third switch it still described limits from an earlier plan and a session capacity of four when the real number was six. Prose about a setup drifts as fast as prose about code, and nothing fails when it does.

**Logins expire on their own schedule.** Each account's server login has an expiry date, and the two dates differ. If one lapses, every session on that account stops with a login error. A login issued before a plan change also kept reporting the old plan. Neither showed up in any health check I had. They are now dates I track.

**Old sessions leave shells behind.** After the third switch there were twelve empty terminal sessions from earlier tasks, with no agent in them. They were harmless, and they were also exactly the accumulation the [cleanup rule](/notes/when-the-agents-outgrew-the-laptop/#more-compute-needs-a-cap-and-a-cleanup-rule) is supposed to prevent. Closing a task session has to include removing its shell.

**A handover file is a test of the context.** If the new lead needs something the handover file and the repository do not contain, that fact was living only in the old session. The fix is to write it into the durable instructions, not into a longer handover.

## 7. What it costs

The second account buys capacity. It is paid for in other ways.

- A switch needs my attention, and so do the manual sign-ins after it.
- Everything stops during the switch. Task sessions are closed, not paused.
- There are now two logins, two settings files, and two sets of services to keep identical. Drift between them is a new class of defect.
- Capacity does not add up in parallel. Two accounts give a longer day, not a wider one.
- Some of each account's allowance is reserved for the handover, so neither can be used to the end.

If a single plan covered the workload, I would delete all of this. Reducing what the agents consume is the better fix, and [routing work by capability and cost](/notes/agentic-closed-loop-development/#5-accountable-delegation-and-cost) is where that effort belongs.

## Conclusion

I set up a second account to get past a usage limit. That is the whole reason it exists.

What I got in addition was an inventory. Moving a running setup from one identity to another forced me to say what is shared, what is per account, and what cannot be moved at all, and to find out which facts were held only by a session that was about to end. The same questions apply to a server restart or a change of tooling. An account switch just asks them on a schedule.

The next note, [When the Agents Became a Team](/notes/when-the-agents-became-a-team/), covers how four to six sessions share one project without getting in each other's way.
