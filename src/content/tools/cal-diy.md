---
name: "Cal.diy (Cal.com Open Source Edition)"
summary: "The MIT-licensed community fork of Cal.com for self-hosted appointment scheduling, kept separate from today's commercial Cal.com platform."
category: "Open Source Apps"
resourceType: "Application"
aiInvolvement: "No AI required"
url: "https://cal.diy/"
repository: "https://github.com/calcom/cal.diy"
aliases: ["Cal.com", "Cal.diy", "calcom/cal.com", "calcom/cal.diy", "Cal.com open-source community edition"]
tags: ["Scheduling", "Bookings", "Calendar", "Self-hosted", "Appointments", "Productivity"]
useCases: ["Self-host individual appointment booking pages and scheduling links", "Experiment with calendar booking infrastructure in a local or personal deployment", "Review open-source scheduling code without enterprise-only components"]
capabilities: ["Community-driven MIT-licensed appointment-scheduling application", "Source code and deployment documentation for self-hosting", "Independently configurable calendars, availability and booking pages"]
requirements: ["Self-managed infrastructure, including PostgreSQL and correctly configured environment secrets", "Calendar/email provider integrations as required by the target booking workflow", "Technical administration of security, backups, upgrades and data handling"]
limitations: ["Not the same software as today's commercial Cal.com product: Cal.com transitioned its main platform to closed source in 2026", "Cal.diy README explicitly recommends personal, non-production use and warns against commercial/enterprise deployments", "Teams, organizations, SSO and enterprise workflow functions from Cal.com were removed from Cal.diy", "There is no managed Cal.diy cloud service; the user is responsible for operations and security"]
verification: "confirmed"
---

## Project identity and 2026 licensing change

[Cal.diy](https://github.com/calcom/cal.diy) is the official open-source community successor to the former `calcom/cal.com` repository identity. The maintainers [announced the transition in April 2026](https://cal.com/blog/cal-diy-open-source-to-closed-source), distinguishing their commercial **Cal.com** scheduling product from the separately maintained **Cal.diy** community project.

## Deployment caution

The README marks Cal.diy as a self-hosted, MIT-licensed fork intended primarily for **personal, non-production use**. It directs commercial and enterprise users to Cal.com. Its configuration includes sensitive booking, authentication and calendar details, so server security and privacy are the operator's responsibility.

**Official hosted commercial service:** https://cal.com/
