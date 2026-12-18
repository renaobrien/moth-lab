# Moth Lab

A free course on AI agents, data and quantum computing, written for people who run things and are not engineers.

55 lessons, about twelve hours. A five-qubit quantum computer simulator is built in. No account, and no code unless you want it.

**Open it:** https://renaobrien.github.io/moth-lab/

**Or download it:** save [moth-lab.html](moth-lab.html) and open it in any browser. It is the whole course in one file and works offline.

## Who it is for

Operators, founders, consultants and anyone who has to make calls about AI without building it.

## Each lesson

1. The idea, in one sentence
2. Why it matters
3. The explanation, with each term defined
4. Numbers, with source and date
5. Limits
6. A line to say in a room
7. Three questions

Progress and notes are saved in your own browser. Nothing is sent anywhere.

## What it covers

| Module | Lessons |
| --- | --- |
| **How agents are built** | One loop first · Skills · Tools and MCP · Pick the model per step · The harness · Brain and hands · Approval gates |
| **Executive agents and decisions** | Always-on assistants · Decision models · Evals · Is this job agent-shaped? · Open models and where they run |
| **Advanced agents** | From prompts to setup · Agents that run for hours · Testing a new model · Grade the outcome · Agents calling agents · When several agents help · Context engineering · Agent memory · GraphRAG · Where agents run |
| **Inside the models** | What a transformer computes · Training, fine-tuning, LoRA and distillation · Reasoning models and effort settings · Sampling, structured output and constrained decoding · Interpretability · Quantization · Benchmarks, contamination and reading a launch claim |
| **Running AI in production** | Inference cost · Retrieval internals · Prompt injection and agent security · Evals with statistics · Traces · Confidential computing and attested inference · Safety evaluations and release policies |
| **Systems and data** | Who can see which row · Search by meaning · From RAG to agentic retrieval |
| **Run a quantum computer** | Read a qubit · Interference · Entanglement · Two bits through one qubit · Teleportation · A first algorithm · Search · Why Shor matters · Noise and error correction · The machines · Run it on a real machine |
| **Quantum for the room** | What a qubit buys a business · What breaks · The new standards and the dates · Reading a quantum headline · A first exposure inventory |

## The quantum computer

The **Quantum computer** page is a simulator with up to five qubits. Place gates on a circuit, step through it to watch the amplitudes change, then run it and read the counts. It can add gate errors to show what noisy hardware does, and it exports any circuit as Qiskit code to run on a real IBM machine.

Ten starter circuits are included: coin flip, interference, entangled pair, three-way entanglement, superdense coding, teleportation, Deutsch's algorithm, Grover's search, and a three-qubit error-correcting code. Each hands-on lesson opens the circuit it needs.

There is also a glossary of 45 terms and a notebook that exports your notes as Markdown.

## Where the material comes from

Lessons are built on primary sources: the vendor's own post, the standards body, or the paper. Each source was opened and read on December 18, 2026. The core quantum lessons are settled textbook physics and say so. Every source shows its publish date, and anything older than a year is marked in the lesson.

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

The checks confirm that every lesson has its parts, every source and term it names exists, every question has an answer, and the simulator gives the right result for each starter circuit. Node 18 or later and Python 3.9 or later.

To run it locally, open `index.html` in a browser. There is no build step and no dependencies.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page |
| `lessons.js` | All course content |
| `app.js` | The course interface. The display name is set on the first line |
| `engine.js` | The quantum simulator and starter circuits |
| `quantum.js` | The Quantum computer page |
| `lab.css` | Styles |
| `moth-lab.html` | The whole course in one file, built by `bundle.py` |
| `tests/check.cjs` | Content checks |

## Corrections

If a source has moved, a number is out of date, or an explanation is unclear, open an issue with the lesson name and what you found.

## Limits

This is an introduction. It will make you fluent enough to ask good questions and follow the answers. It does not replace an engineer, a security review or legal advice. The quantum computer is a simulator that runs on your own machine. It is exact for up to five qubits and uses a simple error model.
