---
title: "How Anchor keeps distraction notes private across devices"
description: "When an app asks what pulled you away from your work, the answer is often personal. Here is how Anchor syncs notes through private iCloud and processes them on-device."
author: "Significant Hobbies"
published: "2026-09-20"
draft: false
tags: ["Guides"]
---

## The Intimacy of an Honest Distraction

When you sit down to work, you set a clear intention. The day is mapped out, and the path forward seems predictable. But when reality diverges from that plan, the reasons are rarely as tidy as a missed calendar alert. Perhaps you were pulled away by an unexpected phone call. Maybe you found yourself doomscrolling the news because of lingering anxiety, or perhaps you needed a break because of a health issue flaring up in the middle of a sprint.

When a focus timer asks what pulled you away, a truthful answer requires vulnerability. The distraction note is a mirror reflecting your internal state, external pressures, and human needs. It is not merely a record of schedule divergence; it is the unfiltered context of your lived day.

If you expect the app to collect this context for analytics, you may write less candidly. The instinct for self-preservation takes over. You stop writing "Overwhelmed by medical debt" and start writing "Financial admin." You stop writing "Spiraling about the project deadline" and start writing "Checking email." The moment telemetry enters the picture, the utility of the tool degrades because the data it collects becomes performative. You are no longer diagnosing your actual life; you are managing a public relations campaign for a cloud database.

Your distraction notes are for your own review. Anchor stores them in encrypted fields in your private iCloud database and runs tagging on your device.

## The Problem with Remote Productivity Tracking

Modern productivity software is almost universally built on an extraction model. The default architecture involves an analytics SDK tracking every interaction, a cloud model processing your inputs to train algorithms, and a central server calculating a global adherence score. This architecture maximizes data harvest, often at the direct expense of user privacy and genuine utility.

This pervasive architecture treats your schedule divergence as raw material for a corporate dashboard. When you pause a timer, the telemetry dutifully records the timestamp, duration, and textual reason, funneling it seamlessly into a data lake.

Consider the profound implications. If a productivity app uses a remote Large Language Model to categorize your distractions, your private notes are sent to an opaque third-party API. The text you write in a moment of frustration is parsed by a server you do not control, potentially retained for training. Furthermore, the metrics derived from this data—streaks, adherence scores, and gamified quotients—often lack critical nuance. They flatten the immense complexity of a lived day into a binary ledger of success or failure, ignoring the reality that a deliberate re-planning of your day is often a valid, healthy outcome.

When productivity tools prioritize cloud metrics over local utility, they fail at their primary stated purpose: helping you understand your unique patterns. Instead of helping diagnose the plan, they force you into a rigid, moralizing framework, opaquely rewriting your life to fit their optimized model.

## How Anchor Builds Local-First Intelligence

Anchor uses Apple’s on-device Foundation Models framework to categorise distractions and group goals. When you explain why you paused your timer, Anchor can use that context to suggest a category such as an internal pull or an external interruption. It runs on-device, including when a Mac or iPhone refines a note synced from Apple Watch.

Because this intelligence runs strictly locally, it can fundamentally respect the explicit locks you place on your own data. If you manually set a category for a distraction—declaring definitively that a specific interruption was a necessary break—that choice is treated as an absolute lock. The automated tagger is strictly forbidden from overwriting a user-set category. The software serves your explicit intentions rather than overriding them with an algorithmic guess derived from a generalized dataset.

## Designing for Optionality: Graceful Degradation

A crucial aspect of robust local-first design is acknowledging that the local environment is inherently unpredictable. Apple Intelligence might be ineligible on an older device model, explicitly disabled by a privacy-conscious user, or the necessary model assets might still be downloading in the background.

If an application relies entirely on an advanced on-device AI model without a backup plan, a missing model file or an older operating system renders the app entirely useless.

Anchor approaches this engineering challenge by treating on-device intelligence as strictly optional, never an absolute requirement for operation. Every model path within the codebase is meticulously designed to degrade gracefully. If the foundation model is unavailable for any reason, the `TaggingService` automatically and silently falls back to a deterministic, rule-based `HeuristicTagger`. The application remains fully usable. Distractions are still captured seamlessly, timed accurately, and saved securely. The categorization might rely on simpler keyword matching rather than deep semantic understanding, but the core operational loop of capturing an interruption remains robust and unbroken. End-of-day summaries, if they cannot be generated locally, are simply omitted rather than faked with hallucinated data.

This profound resilience ensures the application serves the user reliably in all conditions. You can start a focus session, park an unexpected interruption, and review your day's history whether you are connected to a Wi-Fi network or completely offline. Furthermore, the timing logic derives purely from the authoritative wall clock via the `TimeAccount` module, never from an incrementing tick counter that could easily drift across device sleep cycles or application relaunches.

## Syncing through private iCloud

Your schedule, priorities, checklists, focus sessions, and distraction notes can follow you across the devices on your Apple Account. Anchor uses SwiftData and Apple CloudKit for this. It keeps a local copy for offline use and stores private note text in encrypted fields in your private CloudKit database. Tagging and summaries run on your device. Read [Anchor’s privacy policy](/privacy/) for details.

## A Practical Next Action

Take ten focused minutes today to audit the privacy policies of the productivity applications and focus timers you currently rely on. Look specifically for explicit statements about how text inputs and distraction notes are handled. Are these inputs processed by remote Large Language Models? Are they aggregated and used to train third-party algorithms?

If the answers make you uncomfortable, strongly consider transitioning your workflow to tools that prioritize a verifiably local-first architecture. Your schedule divergence is your business alone. Protecting the context of your daily life from corporate extraction is the essential first step toward honest pattern change.
