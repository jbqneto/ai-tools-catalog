---
name: "Travel Hacking Toolkit"
summary: "An agent-ready collection of travel search skills and MCP servers for comparing cash fares, award flights, hotel options, and points or miles redemptions."
category: "Agents & Automation"
resourceType: "Directory / Collection"
aiInvolvement: "AI ecosystem"
url: "https://github.com/borski/travel-hacking-toolkit"
repository: "https://github.com/borski/travel-hacking-toolkit"
aliases: ["borski/travel-hacking-toolkit", "Travel Hacker plugin", "Travel Hacking"]
tags: ["Travel", "Award flights", "Miles", "Points", "Agent Skills", "MCP", "Flight search"]
useCases: ["Compare cash fares with airline award tickets and points-transfer opportunities", "Investigate multi-airline itineraries, stopovers and hotel options", "Equip compatible coding agents with structured travel research workflows"]
capabilities: ["Plugin workflows and agent skills for trip planning, flight and accommodation search", "MCP connections to multiple flight, hotel and ferry data sources", "Points-versus-cash calculations, award search and optional loyalty integrations"]
requirements: ["A supported agent environment, such as Claude Code, Codex or OpenCode, with the appropriate plugin or skill setup", "Account credentials or API keys for some award-availability, live pricing and loyalty-balance features", "Docker and browser automation for certain optional integrations"]
limitations: ["An agent integration collection, not a travel booking agency or proof of confirmed availability", "Some important award search and loyalty features require paid third-party APIs or restricted accounts", "Fare and award prices change; always reconfirm taxes, booking rules and actual availability with the booking provider", "Third-party integrations and browser automation can expose account or itinerary information; inspect dependencies and credentials handling before use"]
verification: "confirmed"
---

## Overview

[Travel Hacking Toolkit](https://github.com/borski/travel-hacking-toolkit) is a set of agent skills and MCP integrations for researching flights, hotels, mileage programs and award itineraries. The upstream project documents integrations including Skiplagged, Kiwi, Trivago, Ferryhopper, Airbnb and Seats.aero, plus optional paid or credentialed providers.

## Costs and safeguards

The project itself declares an MIT license, but *free source code does not imply free travel data, flights or award availability*. Some data providers impose subscription fees, API limits or travel restrictions. Always verify suggested routings and booking conditions on the airline's or provider's booking system, especially virtual interlining, stopovers and hidden-city fares. Avoid supplying passwords to unreviewed scripts.
