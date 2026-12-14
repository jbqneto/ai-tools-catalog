---
name: "RTK (Rust Token Killer)"
summary: "A Rust-based CLI and agent integration that condenses verbose development-command outputs before they are sent to language models."
category: "Developer Tools"
resourceType: "CLI / Developer Tool"
aiInvolvement: "AI ecosystem"
url: "https://github.com/rtk-ai/rtk"
repository: "https://github.com/rtk-ai/rtk"
aliases: ["RTK","Rust Token Killer","rtk-ai/rtk"]
tags: ["Rust","CLI","Token optimization","Claude Code","Terminal output"]
useCases: ["Reduce lengthy Git, test, build and lint logs in agent context","Track token savings from command-output transformations"]
capabilities: ["Single-binary CLI and integrations with multiple coding agents","Command-aware truncation and concise output formatting","Optional configurable transformation pipelines"]
requirements: ["Compatible shell and coding agent with configured RTK hooks or PATH integration","Review of commands and output handling before applying to production workflows"]
limitations: ["Savings vary by command; 60–90% reduction is promotional, not universal","Truncation can omit the error detail needed for debugging unless raw output is retained","Repository documents Apache-2.0 and BUSL-1.1 editions/features; verify the relevant licensing"]
verification: "confirmed"
---

## Overview

RTK is a command-output reduction utility, not a language model. It can be useful for large terminal transcripts, but developers should keep an easy way to inspect full logs. Read the repository's edition and licensing details before deployment.

**Official repository:** https://github.com/rtk-ai/rtk
