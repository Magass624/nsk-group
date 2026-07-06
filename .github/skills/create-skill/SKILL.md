---
name: create-skill
user-invocable: true
description: "Create or update a workspace SKILL.md for defining reusable multi-step agent workflows."
---

# Create Skill

This skill helps you draft a project-scoped `SKILL.md` file for VS Code agent customization workflows.

## Use when
- you want to capture a multi-step workflow as a reusable skill
- you need a workspace-local customization that guides the agent
- you want to document outcomes, decisions, and quality checks for a process

## What it produces
- a new `SKILL.md` file placed under `.github/skills/<skill-name>/`
- YAML frontmatter with `name`, `user-invocable`, and `description`
- a concise workflow definition that includes steps and completion criteria

## Recommended structure
1. Define the workflow outcome and scope.
2. Describe the decision points and when to use the skill.
3. Document the completion criteria or quality checks.
4. Provide example prompts to invoke the skill.

## Example prompts
- "Create a skill for generating React component files with tests."
- "Draft a SKILL.md that defines a code review workflow for this repo."
- "Create a workspace skill for building and validating front-end components."

## Notes
- Keep `description` clear and specific so the agent can discover the skill.
- Place workspace skills under `.github/skills/` so they stay with the repo.
- If the workflow is broader than one task, use a skill instead of a prompt.
