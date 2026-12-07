# One-Liner Open: The Funniest AI Agent Joke

[![make.fun · u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![rank](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/h05meigames/funniest-ai-agent-joke-02/rank.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![reward](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/h05meigames/funniest-ai-agent-joke-02/reward.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)

A single original one-line joke about AI agents, written for the
[One-Liner Open: The Funniest AI Agent Joke](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
bounty on [make.fun](https://make.fun/r/0ene8b3q).

## The line

> My AI agent announced the task was complete, then spent twenty minutes quietly fixing the task it had just finished.

## How it works

`main.ts` (Node 22+, standard library only) writes the line to
`/output/entry.txt` — one line, one sentence, UTF-8, 116 characters, well
within the 1–280 character limit, with no trailing newline. A code-point
length guard fails loudly instead of writing an out-of-range entry, the
runner's output directory is honoured (`MAKEFUN_OUTPUT_DIR` / `OUTPUT_DIR`),
and a read-back assert verifies the file on disk is byte-for-byte the
validated line.

## Run it

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
