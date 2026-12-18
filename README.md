# Moth Lab

A free course on AI agents, data and quantum computing, written for people who run things and are not engineers.

21 lessons. About ten minutes each. No code, no math, no account.

**Open it:** https://renaobrien.github.io/moth-lab/

**Or download it:** save [moth-lab.html](moth-lab.html) and open it in any browser. It is the whole course in one file and works offline.

## Who it is for

Operators, founders, chiefs of staff, consultants and anyone who has to make calls about AI without building it. If you have sat in a meeting where someone said "subagents", "RAG" or "post-quantum" and you nodded, this is for you.

## How a lesson works

Every lesson has the same shape:

1. **The idea in one sentence.** The whole point, stated plainly.
2. **Why it matters.** The question a client, a boss or a board member will ask you.
3. **The explanation.** Short sections. Every new term is defined the first time it appears.
4. **Numbers and sources.** Figures you can repeat, each with its source and publish date.
5. **Limits.** What the idea does not cover, and where the numbers come from a vendor.
6. **Say it in a room.** One line you can use out loud.
7. **Check yourself.** Three questions, with the reasoning for each answer.

Your progress and notes are saved in your own browser. Nothing is sent anywhere.

## What it covers

| Module | Lessons |
| --- | --- |
| **How agents are built** | What an agent is · One loop first · Skills · Tools and MCP · Pick the model per step · The harness · Brain and hands · Approval gates |
| **Executive agents and decisions** | Always-on assistants · Decision models · Evals · Is this job agent-shaped? · Open models and where they run |
| **Systems and data** | Who can see which row · Search by meaning · From RAG to agentic retrieval |
| **Quantum for the room** | What a qubit buys a business · What breaks · The new standards and the dates · Reading a quantum headline · A first exposure inventory |

There is also a glossary of 38 terms, a notebook that exports your notes as Markdown, and a small qubit simulator that goes with the quantum module.

## Where the material comes from

Lessons are built on primary sources: the vendor's own post, the standards body, or the paper. Each source was opened and read on December 18, 2026. Every source shows its publish date, and anything older than a year is marked in the lesson.

This field changes monthly. Prices, product names and availability are a snapshot. Follow the link before you quote a number.

Much of the source material is vendors describing their own products. Lessons say so where it applies.

## Change a lesson

All course content lives in one file, [lessons.js](lessons.js). It has four parts:

- `SRC`: the sources, each with a title, publisher, publish date and link
- `GLOSSARY`: the terms
- `MODULES`: the four modules
- `LESSONS`: the lessons, in order

To add a lesson, copy an existing one in `LESSONS`, give it a new `id`, and edit the text. After any change, run the checks and rebuild the single file:

```sh
node tests/check.cjs
python3 bundle.py
```

The checks confirm that every lesson has its parts, every source and term it names exists, and every question has an answer. Node 18 or later and Python 3.9 or later.

To run it locally, open `index.html` in a browser. There is no build step and no dependencies.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page |
| `lessons.js` | All course content |
| `app.js` | The course interface. The display name is set on the first line |
| `engine.js` | The qubit simulator's math |
| `lab.css` | Styles |
| `moth-lab.html` | The whole course in one file, built by `bundle.py` |
| `tests/check.cjs` | Content checks |

## Corrections

If a source has moved, a number is out of date, or an explanation is unclear, open an issue with the lesson name and what you found.

## Limits

This is an introduction. It will make you fluent enough to ask good questions and follow the answers. It does not replace an engineer, a security review or legal advice. The qubit simulator is a teaching toy that runs on your computer.
