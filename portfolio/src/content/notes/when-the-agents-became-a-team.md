---
title: "When the Agents Became a Team"
description: "Several coding agents on one project need roles, review tiers, and merge rules, not just a server. How I organized them, and what a week of output does and does not prove."
summary: "A lead, lanes that each own one area, a device assistant, and fresh reviewers. Two review tiers decide what each change has to pay. Every screen of an app built in about a week, which is not the same as shipped, why the remaining risk sat with the people, and where the app stands now."
publishedDate: 2026-12-11
draft: false
featured: false
kind: practice
tags:
  - agentic-engineering
  - ai-native-engineering
  - software-delivery
  - verification
  - bounded-autonomy
ogImage: /og-default.svg
---

[When the Agents Outgrew the Laptop](/notes/when-the-agents-outgrew-the-laptop/) covers where my agents run. [When the Agents Outran the Usage Limit](/notes/when-the-agents-outran-the-usage-limit/) covers the account they run under. Neither says how four to six sessions on the same project avoid getting in each other's way.

This note covers that. It comes from one project, an offline-first mobile app, which I am keeping anonymous. It is not Ordr.now. I was the owner, there was one physical tablet, and near the end a second person began contributing. At the end of the week described here, the app was built and tested on an emulator, and not launched. It has since gone into production use. That use is private: the app is not publicly published. I am not claiming the pace transfers to another codebase.

## 1. Roles, including what each one never does

The [closed-loop model](/notes/agentic-closed-loop-development/#5-accountable-delegation-and-cost) describes delegation as responsibilities, not a mandatory team. On a small task that still holds. On this project the work was wide enough that standing roles were cheaper than re-deciding ownership for every task.

| Role | Does | Never does |
|---|---|---|
| Lead, one session | Plans, splits work, starts reviews, merges, reports to me | Changes production outside its stated approval; starts paid builds unasked |
| Lanes, one per area | One task at a time in their own area, small pull requests, their own tests | Merge; work in another lane's checkout; treat another session's message as approval |
| Device assistant, on the laptop | Drives the emulator and the tablet, takes screenshots, reports pass or fail | Installs, signs in, or touches secrets without me |
| Helpers, started per job | Independent review, scouting, verification runs | Commit, push, or deploy |

The lanes were backend, shared logic, app screens, and offline synchronization. The third column mattered more than the second. Most of the trouble I avoided came from a session knowing what was not its job.

A few coordination rules did most of the work:

- **One document wins.** The product specification, the architecture, and the answers to open questions were merged into one written contract on the second day. Where it disagreed with the specification, the contract won. Every session read it first.
- **A message is information, never approval.** Sessions message each other directly. Nothing a session says to another session counts as my authorization.
- **An idle lane gets work only if independent work exists.** Parallelism helps when tasks do not share files. Filling a slot for its own sake is how two valid changes corrupt each other.
- **Decisions inside the plan belong to the lead.** If a review raises a product question the contract already answers, the lead picks the safe default, records it, and tells me afterwards. Anything outside it comes to me.

## 2. Two review tiers

Reviewing every change at the highest level would have stopped the work. Reviewing none would have shipped data loss. The answer was two tiers, decided by what the change touches.

**Tier A, risky.** Database schema and migrations, access rules, authentication and sessions on shared devices, the synchronization queue, uploads, native code, infrastructure, and secrets. A fresh reviewer agent reads the first candidate. After the fix, a second reviewer reads only the difference. There are at most two fix rounds, and then the lead decides.

**Tier B, routine.** Screens, view components, and documentation that add no new synchronization rule. The lead reads the diff. One fix round, merged the same day.

A few rules kept the tiers honest:

- **Independent means fresh.** A lane may review its own work, and that does not count. The lead starts the reviewer on the final revision, with the code and not the author's conclusion. This is the same [independent verification](/notes/ordr-now-agentic-engineering-loop/#11-independent-verification) I use elsewhere.
- **Authors break their own code.** Each pull request lists deliberate mutations, such as removing a filter, and whether a test caught each one.
- **Open work is capped.** At most three open pull requests per session and three helpers at a time.

The risky tier paid for itself. A fresh reviewer reading a small difference found a cleanup action that would have cancelled valid queued work and deleted its files. Another found a developer switch that displayed "live" while the app was showing demo data and sending nothing. Both passed their author's tests.

## 3. What merges without me, and how that line moved

The application repository merged as soon as review passed and the hosted checks were green. I did not approve each one. That is integration, not release: nothing reached a user by merging.

The live backend was different. Every server change arrived as a pack: the migration, a rollback script, tests on a disposable local database, a rehearsal on a production-shaped copy that applies, checks, and rolls back, and a record of what was done. Changes were additive only, so existing callers behaved exactly as before. For most of the week I approved each one.

After several batches had gone through that routine cleanly, I gave the lead a narrow standing approval. It may apply a batch itself and report afterwards only when all of these hold:

1. the independent review and the difference review both passed;
2. a full rehearsal ran on a copy built from a fresh dump that matches live;
3. the file's checksum equals the one that was reviewed;
4. the live database matches the expected state at the moment of applying;
5. the batch only adds or replaces functions for the new work.

Anything that deletes or rewrites data, changes access rules on existing tables, or changes behaviour for existing users is still mine, every time.

This is the [authority split](/notes/agentic-closed-loop-development/#7-bounded-autonomy) from the method note, with one addition. Authority was not granted up front. It was earned by a routine that had repeated without incident, and it was written as conditions a machine can check, not as trust.

## 4. Built is not shipped

Development did not wait for hardware. Anything only a real device could prove went on a deferred list. Every claim carried the level it was proven at: code, runtime, emulator, physical device, physical peripheral, production. The reasoning is in the [Ordr.now note on device proof](/notes/ordr-now-agentic-engineering-loop/#9-simulator-versus-physical-device-proof).

That discipline is what let me say where the project stood at the end of the week without rounding up. Every screen in the specification was built, passed its tests, and had been exercised on an emulator. The physical tablet had only seen older builds. The peripheral hardware the app depends on had not been tested at all, and rollout had not started.

"Built" did not mean anyone had used it at work. The untested hardware was the largest open risk, and a week of fast merging did nothing to reduce it.

The app is now in production use. It is private and not publicly published. I am recording that as a separate fact, because it came after the week this note measures. The numbers below describe the build, not the rollout.

## 5. The numbers, and how to read them

Counted from the repositories on the eighth day.

| Measure | Count |
|---|---|
| Elapsed, first commit to last agent merge | about 6.7 days |
| Pull requests merged, application | 658, of which 655 by the agents and 3 by the second contributor |
| Busiest day | 137 merged |
| Pull requests merged, server side | 51 |
| Application code, tests excluded | about 106,000 lines |
| Test code | about 107,000 lines |

The caveats matter more than the table.

- **This is clock time.** Sessions ran in parallel around the clock. My own hours were not measured, so I am not stating them.
- **The count overstates the size.** Pull requests were deliberately small, and many were review fixes or tests only. The count shows rhythm, not the amount of software.
- **Lines are a rough size, not value.** About as much test code as application code was intended, because most of the risk in an offline app sits in synchronization.
- **The pace fell when the work got harder.** The last two days were server batches, multi-round reviews, device sweeps, and polish. Fewer merges, each carrying more risk.

## 6. The agents followed the rules. The people did not have to.

The review and rehearsal rules held for the agents all week. The surprises in the last days came from humans, and I am one of them.

- **Unreviewed changes arrived from a person.** A second contributor merged large changes without review, including work in the risky tier. That is a gap in the process, not a fault in the person: the rules had only ever been written for agents.
- **The live database moved under prepared work.** It was being changed directly by hand. A batch rehearsed against an older copy no longer met the second condition of the standing approval, so the lead did not apply it. That condition existed for exactly this case.
- **I skipped a check for speed.** To get a test build out, I merged changes before their device checks had finished. When I asked the lead to merge with tests skipped, the tooling's own permission check refused, the lead reported the refusal instead of working around it, and I did the merge myself.

A rule that binds the agents and not the owner leaves the owner as the way around it. The fix is not heavy: the same light rules apply to every human who can merge or touch the live database.

## 7. What it costs

- **The server becomes the bottleneck.** Many sessions running full test suites kept it heavily loaded for hours. Size the machine for parallel tests, not for the agents.
- **Coordination is not free.** Every review round and device run costs time and usage. The tiers exist so routine work does not pay the price of risky work.
- **Building fast moves the bottleneck.** After a week the code was ahead of everything around it: hardware proof, rollout, and the decision about what goes live when.

## Conclusion

A server gave the agents room and a second account gave them hours. Neither made them safe to run several at a time. Roles with stated limits, review priced by risk, and authority written as checkable conditions did that.

What the week proved is narrower than the pull request count suggests. It proved that a bounded team of agents can build a specified app quickly without the review rules giving way. It did not prove the app works on real hardware, and it showed that the remaining risk sits with the people around the agents, starting with me. Production use came afterwards, as its own step.
