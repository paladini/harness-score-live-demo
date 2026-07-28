# Harness Score Live Demo

An interactive, beginner-friendly talk about harness engineering - and a real repository designed to
score L3 with [Harness Score](https://github.com/paladini/harness-score).

The presentation is written in Brazilian Portuguese and uses a simple cockpit metaphor: a capable
pilot still needs guidance, instruments, feedback, and safety controls. The repository makes every
concept tangible with committed artifacts.

## Live presentation

Open the [GitHub Pages presentation](https://paladini.github.io/harness-score-live-demo/).

Use Arrow keys, Page Up/Page Down, Space, Home, and End to navigate. The overview button exposes all
eleven slides.

## Run locally

```bash
npm install
npm run dev
```

Then run the same checks used in CI:

```bash
npm run check
npm run scan
npm run scan:gate
```

## Why L3, not L4?

L3 means the repository has deterministic sensors and CI feedback. This demo includes tests, lint,
strict JavaScript type checking, a production build, pre-commit feedback, and CI.

It intentionally does not install agent-runtime hooks. That missing dimension creates the central
teaching moment: a written rule asks the model to behave, while a gate hook enforces behavior outside
the model. Adding gate and feedback hooks would be the next step toward L4.

## Repository as teaching material

| Concept | Real artifact |
| --- | --- |
| Global project guidance | [`AGENTS.md`](./AGENTS.md) |
| Path-scoped guidance | [`.cursor/rules/slides.mdc`](./.cursor/rules/slides.mdc) |
| Reusable workflow | [`.agents/skills/rehearse-demo/SKILL.md`](./.agents/skills/rehearse-demo/SKILL.md) |
| Purpose-built reviewer | [`.cursor/agents/talk-reviewer.md`](./.cursor/agents/talk-reviewer.md) |
| Explicit command | [`.cursor/commands/rehearse.md`](./.cursor/commands/rehearse.md) |
| Deterministic sensors | [`package.json`](./package.json) and [`tests/`](./tests/) |
| Independent feedback | [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) |
| Maturity gate | `npm run scan:gate` |

## Presentation outline

1. The system around the model
2. The cockpit analogy
3. Feedforward, feedback, and guardrails
4. The L0-L4 maturity scale
5. The six Harness Score dimensions
6. The four questions a useful `AGENTS.md` answers
7. Scoped rules, skills, and commands
8. Deterministic sensors
9. Runtime hooks and the L3-L4 boundary
10. A live Harness Score scan
11. Three closing ideas

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Changes should preserve the beginner-level narrative,
accessibility, and deliberate L3 target.

## License

[MIT](./LICENSE)
