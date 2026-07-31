
# Playwright MCP + AI Agents Testing Workflow

## Project Overview

This project demonstrates an AI-assisted browser automation workflow using **Playwright MCP (Model Context Protocol)** and specialized AI agents.

The workflow allows AI agents to interact with a real application through Playwright MCP, understand the application state, and generate Playwright tests based on actual browser interaction instead of relying only on assumptions.

---

## Project Architecture

The workflow uses three AI agents:

### Planner Agent

Responsible for:

- Exploring application workflows
- Navigating through application features
- Creating a prioritized test plan

---

### Generator Agent

Responsible for:

- Converting test plans into Playwright test files
- Validating locators using live application information
- Creating tests based on observed application behavior

---

### Healer Agent

Responsible for:

- Investigating failed tests
- Reproducing failures
- Helping identify whether issues are related to application changes or test issues

---

## How Playwright MCP Works

Playwright MCP provides browser interaction capabilities to AI agents.

The agent can use browser tools to:

- Navigate pages
- Read application structure
- Click elements
- Enter information
- Observe application behavior

The workflow uses accessibility tree information to understand page elements and create interactions based on the real application state.

---

## MCP Architecture

The Model Context Protocol connects AI applications with external tools.

### Host

The AI application that interacts with the user.

Examples:

- Claude Code
- Cursor
- VS Code agent mode
- Claude Desktop

### Client

The connector responsible for communication between the host and MCP servers.

### Server

A process that exposes tools and executes actions.

Playwright MCP works as the browser automation server.

---

## Workflow

AI Agent
|
↓
Playwright MCP
|
↓
Browser Interaction
|
↓
Application State Feedback
|
↓
Test Generation / Analysis


---

## Key Concepts Demonstrated

- AI agents with specialized responsibilities
- Browser automation through MCP
- Accessibility tree based interaction
- AI-assisted Playwright test generation
- Test failure investigation workflow

---

## Technologies and Concepts

- Playwright
- Model Context Protocol (MCP)
- AI Agents
- Browser Automation
- Accessibility Tree
- Automated Test Generation

---

## Summary

This project demonstrates how Playwright MCP enables AI agents to interact with real applications and create a structured workflow for AI-assisted testing using Planner, Generator, and Healer agents.


