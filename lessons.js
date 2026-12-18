'use strict'
// Moth Lab course content. Edit this file to change lessons.
// Every source was opened and checked on the date in CHECKED. Dates are publish dates.
const CHECKED='2026-12-18'

const SRC={
 attn:{label:'Attention Is All You Need',org:'Vaswani et al., arXiv',date:'2017-06-12',url:'https://arxiv.org/abs/1706.03762',note:'The paper that introduced the transformer, so the age is expected.'},
 ftune:{label:'Fine-Tuning Large Language Models, Part 2',org:'Wei-Meng Lee, CODE Magazine',date:'2026-11-05',url:'https://www.codemag.com/Article/2612041/Fine-Tuning-Large-Language-Models-Part-2',note:'November/December 2026 issue. Date is the page\'s "Updated" line.'},
 effort:{label:'Controlling Reasoning Effort in LLMs',org:'Sebastian Raschka',date:'2026-07-18',url:'https://magazine.sebastianraschka.com/p/controlling-reasoning-effort-in-llms'},
 jsb:{label:'JSONSchemaBench: A Rigorous Benchmark of Structured Outputs for Language Models',org:'Geng et al., arXiv',date:'2025-01-18',url:'https://arxiv.org/abs/2501.10868'},
 cdgap:{label:'Constrained Decoding Eliminates Structural Failures in Small LLMs but Reveals a Scale-Dependent Semantic Gap',org:'Chavan, arXiv',date:'2026-09-20',url:'https://arxiv.org/abs/2609.23742'},
 interp:{label:'Interpretability team priorities update',org:'Anthropic, Transformer Circuits Thread',date:'2026-12-03',url:'https://transformer-circuits.pub/2026/priorities-update/index.html'},
 circuits:{label:'Circuits Updates, December 2026',org:'Anthropic, Transformer Circuits Thread',date:'',url:'https://transformer-circuits.pub/2026/december-update/index.html',note:'Dated December 2026 with no day given. The authors call the results preliminary.'},
 quant:{label:'Which Quantization Should I Use? A Unified Evaluation of llama.cpp Quantization on Llama-3.1-8B-Instruct',org:'Kurt, arXiv',date:'2026-01-11',url:'https://arxiv.org/abs/2601.14277'},
 earshot:{label:'Earshot: speech to text that stays on your device',org:'Simon Willison',date:'2026-12-08',url:'https://simonwillison.net/2026/Dec/8/earshot/'},
 softc:{label:'Soft Contamination Means Benchmarks Test Shallow Generalization',org:'Spiesberger et al., arXiv',date:'2026-02-16',url:'https://arxiv.org/abs/2602.12413',note:'Revised Nov 10, 2026.'},
 astrasw:{label:'GPT-6.3 Astra',org:'Simon Willison',date:'2026-12-11',url:'https://simonwillison.net/2026/Dec/11/gpt-63-astra/'},
 errbars:{label:'A statistical approach to model evaluations',org:'Anthropic',date:'2024-11-19',url:'https://www.anthropic.com/research/statistical-approach-to-model-evals',note:'The standard reference on error bars for evals. The statistics have not changed.'},
 infer:{label:'Chip Huyen explains how to cut inference costs without new hardware',org:'The New Stack',date:'2026-09-13',url:'https://thenewstack.io/pg-99-conf-2026-inference-costs/',note:'Sponsored article reporting a conference talk.'},
 rerank:{label:'Top reranking models to boost RAG accuracy in 2026',org:'Redis',date:'2026-07-26',url:'https://redis.io/blog/top-reranking-models-rag-accuracy/',note:'Vendor blog. Its product figures are vendor claims.'},
 trifecta:{label:'The lethal trifecta for AI agents: private data, untrusted content, and external communication',org:'Simon Willison',date:'2025-06-16',url:'https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/',note:'The post that named the pattern.'},
 owasp:{label:'OWASP 2026 LLM Top 10: "The model will be fooled"',org:'Help Net Security',date:'2026-08-06',url:'https://www.helpnetsecurity.com/2026/08/06/owasp-2026-llm-top-10-released/',note:'News report on the OWASP list published Aug 4, 2026.'},
 fmf:{label:'Emerging Security Practices for AI Agents',org:'Frontier Model Forum',date:'2026-06-03',url:'https://www.frontiermodelforum.org/?p=6694'},
 otel:{label:'OpenTelemetry GenAI Semantic Conventions Explained',org:'Dash0',date:'2026-09-14',url:'https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained',note:'Updated Sep 15, 2026.'},
 otelrepo:{label:'OpenTelemetry GenAI Semantic Conventions (repository)',org:'OpenTelemetry',date:'',url:'https://github.com/open-telemetry/semantic-conventions-genai'},
 nvcc:{label:'Hardware-Rooted AI Security That Won\'t Slow You Down',org:'NVIDIA',date:'2026-07-02',url:'https://developer.nvidia.com/blog/hardware-rooted-ai-security-that-wont-slow-you-down/',note:'Updated Oct 26, 2026. The benchmark is vendor-run.'},
 rhcc:{label:'Protect data offloaded to GPU-accelerated environments with OpenShift sandboxed containers',org:'Red Hat Developer',date:'2026-05-22',url:'https://developers.redhat.com/articles/2026/05/22/protect-data-offloaded-gpu-accelerated-environments-openshift-sandboxed'},
 align:{label:'How we measure alignment',org:'OpenAI',date:'2026-12-03',url:'https://openai.com/index/how-we-measure-alignment'},
 rsp:{label:'Responsible Scaling Policy',org:'Anthropic',date:'',url:'https://www.anthropic.com/responsible-scaling-policy',note:'Version 3.4, effective July 8, 2026. Page updated Dec 10, 2026.'},
 metr:{label:'Common Elements of Frontier AI Safety Policies',org:'METR',date:'2025-12-16',url:'https://metr.org/common-elements'},
 fold:{label:'When to fold subagents into your main agent loop',org:'Anthropic',date:'2026-10-22',url:'https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop'},
 managed:{label:'Scaling Managed Agents: Decoupling the brain from the hands',org:'Anthropic',date:'2026-04-08',url:'https://www.anthropic.com/research/managed-agents'},
 gpt6:{label:'A model guide for the GPT-6 family',org:'OpenAI',date:'2026-10-02',url:'https://openai.com/index/practical-guide-building-gpt-6/'},
 astra:{label:'Rethinking skills and prompts for GPT-6 Astra',org:'OpenAI',date:'2026-09-11',url:'https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra'},
 aaif:{label:'Donating Agent Skills to the Agentic AI Foundation',org:'Simon Willison',date:'2026-10-22',url:'https://simonwillison.net/2026/Oct/22/donating-agent-skills/'},
 harness:{label:'Harness engineering: leveraging Codex in an agent-first world',org:'OpenAI',date:'2026-02-11',url:'https://openai.com/index/harness-engineering/'},
 patterns:{label:'4 engineering patterns behind the strongest AI Agents Challenge submissions',org:'Google',date:'2026-09-02',url:'https://developers.googleblog.com/4-engineering-patterns-behind-the-strongest-ai-agents-challenge-submissions/'},
 mods:{label:'Mods overview (Claude Code docs)',org:'Anthropic',date:'',url:'https://code.claude.com/docs/en/plugins/mods/overview'},
 mcp:{label:'What is the Model Context Protocol (MCP)?',org:'modelcontextprotocol.io',date:'',url:'https://modelcontextprotocol.io/docs/getting-started/intro'},
 dots:{label:'Introducing dots',org:'OpenAI',date:'2026-09-29',url:'https://openai.com/index/introducing-dots/',note:'Page updated Dec 14, 2026.'},
 duet:{label:'Introducing Claude Duet',org:'Anthropic',date:'2026-10-21',url:'https://claude.com/resources/articles/claude-duet',note:'Page updated Dec 10, 2026.'},
 gemini:{label:'Bringing the Gemini agent to businesses everywhere',org:'Google',date:'2026-12-09',url:'https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/'},
 jev:{label:'Jev guide',org:'OpenRouter',date:'',url:'https://openrouter.ai/docs/guides/community/jev',note:'Page says "As of October 16, 2026".'},
 jevvb:{label:'Companies are putting Jev in charge of AI agent decisions, and prompt injection can influence the verdict',org:'VentureBeat',date:'2026-09-21',url:'https://venturebeat.com/security/companies-are-putting-jev-in-charge-of-ai-agent-decisions-and-prompt-injection-can-influence-the-verdict'},
 evals:{label:'AI Evals FAQ',org:'Hamel Husain and Shreya Shankar',date:'2026-09-18',url:'https://hamel.dev/blog/posts/evals-faq/',note:'Last modified Nov 28, 2026.'},
 intake:{label:"How Anthropic's engineers turn ideas into AI agents",org:'Anthropic',date:'2026-12-07',url:'https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents'},
 hf:{label:'State of Open Source on Hugging Face: Fall 2026',org:'Hugging Face',date:'2026-11-30',url:'https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026'},
 mistral:{label:'GLM-5.4 is now available on Mistral Cloud, on day zero',org:'Mistral',date:'2026-12-02',url:'https://mistral.ai/news/glm-5-4/'},
 rls:{label:'Row Level Security',org:'Supabase docs',date:'',url:'https://supabase.com/docs/guides/database/postgres/row-level-security'},
 vectors:{label:'AI and Vectors',org:'Supabase docs',date:'2026-11-17',url:'https://supabase.com/docs/guides/ai',note:'Date is the page\'s "Updated" line.'},
 llama:{label:'RAG is dead, long live agentic retrieval',org:'LlamaIndex',date:'2025-05-29',url:'https://www.llamaindex.ai/blog/rag-is-dead-long-live-agentic-retrieval'},
 sok:{label:'SoK: Agentic Retrieval-Augmented Generation',org:'Mishra et al., arXiv',date:'2026-03-10',url:'https://arxiv.org/abs/2603.07379'},
 nist:{label:'NIST releases first 3 finalized post-quantum encryption standards',org:'NIST',date:'2024-08-13',url:'https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards',note:'These are the standards in force, so the age is expected.'},
 ir8547:{label:'NIST IR 8547, Transition to Post-Quantum Cryptography Standards (final)',org:'NIST',date:'2026-10-27',url:'https://csrc.nist.gov/pubs/ir/8547/final'},
 csa:{label:'NIST IR 8547 Final: Post-Quantum Deadlines Become Vendor Requirements',org:'Cloud Security Alliance',date:'2026-10-30',url:'https://labs.cloudsecurityalliance.org/research/csa-research-note-nist-ir8547-pqc-transition-20261030-csa-st/'},
 quantinuum:{label:'Quantinuum breaks error-correction world record by 10x',org:'Quantinuum',date:'2026-10-19',url:'https://www.quantinuum.com/press-releases/quantinuum-breaks-error-correction-world-record-by-10x-validating-its-leading-path-to-fault-tolerant-quantum-computing-by-2029'},
 echoes:{label:'Our Quantum Echoes algorithm is a big step toward real-world applications for quantum computing',org:'Google',date:'2025-10-22',url:'https://blog.google/innovation-and-ai/technology/research/quantum-echoes-willow-verifiable-quantum-advantage/'},
 qubitreport:{label:'Quantum computing weekly round-up, week ending October 24, 2026',org:'The Qubit Report',date:'2026-10-23',url:'https://thequbitreport.com/quantum-computing-weekly-round-up/2026/10/23/quantum-computing-weekly-round-up-week-ending-october-24-2026/'},
 ctxeng:{label:'Effective context engineering for AI agents',org:'Anthropic',date:'2025-09-29',url:'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'},
 memsurvey:{label:'Memory in the Age of AI Agents (survey)',org:'arXiv 2512.13564',date:'2025-12-15',url:'https://arxiv.org/abs/2512.13564',note:'Revised January 13, 2026.'},
 graphrag:{label:'GraphRAG documentation',org:'Microsoft Research',date:'',url:'https://microsoft.github.io/graphrag/',note:'Living page with a 2025 copyright line.'},
 zdr:{label:'Offer zero data retention with Enterprise Frontier Safeguards to your eligible customers',org:'Anthropic',date:'2026-12-17',url:'https://claude.com/resources/articles/offer-zero-data-retention-with-enterprise-frontier-safeguards'},
 ccbest:{label:'Rethinking Claude Code best practices',org:'Anthropic',date:'2026-12-16',url:'https://claude.dev/blog/rethinking-claude-code-best-practices/'},
 modeleval:{label:'How to evaluate new models: four best practices from six teams',org:'Anthropic',date:'2026-12-17',url:'https://claude.com/resources/articles/how-teams-evaluate-new-models'},
 harbor:{label:'Evaluating sandbox agents with Harbor on Gemini platform',org:'Google',date:'2026-12-16',url:'https://developers.googleblog.com/evaluating-sandbox-agents-with-harbor-on-gemini-platform/'},
 a2a:{label:'Beyond the chat window: Calling Gemini Enterprise agents with A2A',org:'Google',date:'2026-12-17',url:'https://developers.googleblog.com/beyond-the-chat-window-calling-gemini-enterprise-agents-with-a2a/'},
 swarms:{label:'Swarms, Solos, Messageboards, and Artifactory: When does it help to let a swarm talk?',org:'Hugging Face',date:'2026-12-11',url:'https://huggingface.co/blog/training-swarms-part-2'},
 astra63:{label:'Introducing GPT-6.3 Astra',org:'OpenAI',date:'2026-12-11',url:'https://openai.com/index/introducing-gpt-6-3-astra/',note:'Date from OpenAI\'s news index. The page itself shows only the year.'},
 skydive:{label:'Meet Skydive',org:'OpenAI',date:'2026-12-14',url:'https://openai.com/index/meet-skydive/'},
 ibmplans:{label:'Overview of plans (IBM Quantum Platform docs)',org:'IBM',date:'',url:'https://quantum.cloud.ibm.com/docs/en/guides/plans-overview',note:'Living page. It refers to changes made in November 2026.'},
 ibm:{label:'Quantum Business Foundations (free course)',org:'IBM Quantum Learning',date:'',url:'https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations'}
}

const GLOSSARY={
 'Attention':'The step inside a transformer where each token pulls in information from the other tokens in the window, weighted by how relevant each one is.',
 'Logit':'The raw score a model gives each possible next token before the scores are turned into probabilities.',
 'Temperature':'A setting that sharpens or flattens the next-token probabilities. Low values make output more repeatable, high values more varied.',
 'Pretraining':'The first and largest stage of training, where a model learns to predict the next token across a very large body of text.',
 'Fine-tuning':'Further training of an existing model on a smaller set of examples so it does one job better.',
 'LoRA':'Low-rank adaptation. A fine-tuning method that freezes the model and trains small added matrices, usually under 1% of the parameters.',
 'Distillation':'Training a small model on the outputs of a large one so the small one copies its behavior on a task.',
 'Constrained decoding':'Blocking, at each step, every next token that would break a required format such as a JSON schema.',
 'Activation':'The numbers inside a model partway through its computation. They hold whatever the model is representing at that point.',
 'Interpretability':'Research that works out what a model is doing internally by studying its activations and components.',
 'Quantization':'Storing a model\'s weights at lower numeric precision, for example 4 bits each, so it uses less memory.',
 'Benchmark contamination':'Test questions, or close rewordings of them, appearing in a model\'s training data, which inflates its score.',
 'Standard error':'How far a measured score is likely to sit from the true one because of the limited number of questions.',
 'Time to first token':'The delay between sending a request and the first piece of the answer arriving.',
 'Prefill and decode':'The two phases of answering. Prefill reads the whole prompt once. Decode writes the answer one token at a time.',
 'Batching':'Running several requests through the hardware together to use it more fully.',
 'Hybrid search':'Running keyword search and vector search together and merging the results.',
 'Reranker':'A slower, more accurate model that reorders a shortlist of search results before they reach the main model.',
 'Lethal trifecta':'An agent that has private data, reads untrusted content and can send data out. With all three, hidden instructions can steal the data.',
 'Span':'One timed step in a trace, such as a model call or a tool call. Spans nest to show what happened inside what.',
 'Trusted execution environment':'A hardware-isolated area where data stays encrypted to everything outside it, including the machine\'s operator.',
 'Attestation':'Signed evidence from hardware stating exactly what environment is running, checked before any secret is released to it.',
 'Eval awareness':'A model recognizing that it is being tested, which can change how it behaves in the test.',
 'Capability threshold':'A defined level of model ability that, once reached, requires stronger safeguards under a developer\'s safety policy.',
 'System card':'The document a developer publishes with a model release describing its capabilities and safety test results.',
 'Agent':'A model that works in a loop: it picks an action, sees the result, and picks the next one, until the job is done or a limit stops it.',
 'Model':'The trained AI system that reads text and produces text. Claude, GPT and Gemini are model families.',
 'Tool':'An action a model can ask for, such as search the inbox or create an invoice. The software around the model carries it out.',
 'Tool call':'One request from the model to run a tool, with the details filled in.',
 'Context window':'Everything the model can see at one moment: instructions, the conversation, tool results. It has a size limit.',
 'Token':'The unit of text a model reads and writes, and the unit you pay for. A token is roughly three quarters of a word.',
 'System prompt':'The standing instructions an agent starts every job with.',
 'Harness':'The software around the model. It runs the loop, passes tool calls to the right place, and enforces limits.',
 'Subagent':'A second agent with its own context window, tools and instructions, called by a main agent.',
 'Skill':'A folder of instructions for one kind of job. The agent sees a one-line description and opens the full instructions only when the job calls for it.',
 'Progressive disclosure':'Showing the agent short descriptions first and loading the full content only when needed.',
 'MCP':'Model Context Protocol. An open standard for connecting AI apps to outside systems, so one connector works across many apps.',
 'MCP server':'A connector built to the MCP standard. It offers tools and data from one system to any AI app that speaks MCP.',
 'Reasoning effort':'A setting for how long a model thinks before it answers. More effort costs more and takes longer.',
 'Prompt caching':'Reusing text the model has already processed, at a steep discount, when the start of a request repeats.',
 'Compaction':'Shrinking a long conversation to the parts needed to keep going.',
 'Session':'The running record of everything that happened in one agent job.',
 'Sandbox':'A sealed workspace where an agent can run code and edit files without touching anything else.',
 'Prompt injection':'Text planted in something the agent reads, such as an email or web page, written to hijack its instructions.',
 'Deterministic check':'A plain rule in code that gives the same answer every time, such as "refunds over $500 need a manager".',
 'Decision model':'A small model that returns a typed answer with a probability, such as yes at 0.92, in place of written text.',
 'Eval':'A test that shows whether an AI system does what you want. Each eval checks one behavior.',
 'Trace':'The full record of one run: what the agent saw, each step it took, and what it produced.',
 'Open-weight model':'A model whose trained files are published, so anyone can run or host it.',
 'Zero data retention':'A provider setting where nothing from your requests is stored after the answer is returned.',
 'Row Level Security':'Database rules that decide which rows each user can read or change. Often shortened to RLS.',
 'Embedding':'A list of numbers that stands for the meaning of a piece of text, so similar meanings land close together.',
 'Vector search':'Finding the stored items whose embeddings sit closest to the embedding of a question.',
 'RAG':'Retrieval-augmented generation. The system looks up relevant passages first and hands them to the model with the question.',
 'Shot':'One run of a circuit with a read at the end. Results are reported as counts over many shots.',
 'Superposition':'A qubit prepared so that more than one result is possible when it is read.',
 'Amplitude':'The number attached to each possible result. Its square is the chance of that result, and it can be negative.',
 'Interference':'Amplitudes adding together or cancelling out. Quantum algorithms use it to suppress wrong answers.',
 'Entanglement':'A link between qubits where their results are correlated and the group can only be described as a whole.',
 'No-cloning theorem':'The proven result that an unknown qubit cannot be copied.',
 'Threshold':'The physical error rate below which adding more qubits to an error-correcting code improves the logical qubit.',
 'Qubit':'The basic unit of a quantum computer. When read it gives 0 or 1, and before that it can be set so either result is possible.',
 'Physical qubit':'One actual device on the chip. Physical qubits make errors often.',
 'Logical qubit':'A group of physical qubits working together to act as one reliable qubit.',
 'Error correction':'Using many physical qubits to catch and fix mistakes, producing logical qubits.',
 'Fidelity':'How often an operation does what it should. 99.9% fidelity means about one error per thousand operations.',
 'Public-key cryptography':'Math that lets strangers share secrets and prove identity. It protects web traffic, signatures and crypto wallets.',
 'Digital signature':'Proof that a message or transaction came from the holder of a private key and was left unchanged.',
 'PQC':'Post-quantum cryptography. New public-key methods built to resist attack by quantum computers. They run on ordinary computers.',
 'Harvest now, decrypt later':'Copying encrypted data today in order to read it once a strong enough quantum computer exists.'
}

const MODULES=[
 {id:'agents',title:'How agents are built',blurb:'The vocabulary for agent design in 2026: the loop, skills, tools, model choice, the harness, and where approvals go.',
  deeper:['Anthropic Academy courses on Agent Skills, MCP and the Claude API (free): https://anthropic.skilljar.com/']},
 {id:'exec',title:'Executive agents and decisions',blurb:'Always-on assistants, the small models that make yes or no calls, how to test any of it, and how to tell whether a job suits an agent.',
  deeper:['Neo4j and Generative AI certification (free): https://graphacademy.neo4j.com/certifications/']},
 {id:'adv',title:'Advanced agents',blurb:'Setup over prompts, agents that run for a day, testing new models, grading outcomes, agents calling agents, teams of agents, context, memory, GraphRAG, and where agents run.'},
 {id:'models',title:'Inside the models',blurb:'What a transformer computes, how models are trained and adapted, reasoning effort, sampling and structured output, interpretability, quantization, and how to read a benchmark.'},
 {id:'prod',title:'Running AI in production',blurb:'Inference cost, retrieval internals, prompt injection, evals with statistics, traces, confidential computing, and safety evaluations.'},
 {id:'data',title:'Systems and data',blurb:'The data layer every agent depends on: who can see which row, search by meaning, and how retrieval changed.',
  deeper:['Kleppmann and Riccomini, Designing Data-Intensive Applications, 2nd edition (book): https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/']},
 {id:'qc',title:'Run a quantum computer',blurb:'Hands-on. Eleven lessons, each with a circuit to run on the built-in quantum computer: interference, entanglement, teleportation, two algorithms, error correction, and real hardware.',
  deeper:['IBM Quantum Learning (free courses): https://quantum.cloud.ibm.com/learning/en/courses','IBM Quantum Platform, free Open Plan: https://quantum.cloud.ibm.com/docs/en/guides/plans-overview']},
 {id:'quantum',title:'Quantum for the room',blurb:'What a quantum computer is good for, what it breaks, the dates that are now official, and how to read a headline.',
  deeper:['IBM Quantum Business Foundations (free course): https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations','Sutor, Dancing with Qubits (book): https://www.packtpub.com/en-us/product/dancing-with-qubits-9781837636754']}
]

const LESSONS=[
// ───────────────────────── Module 1
{id:'one-loop-first',module:'agents',minutes:10,
 title:'One loop first',
 idea:'Start with a single agent that loads instructions when it needs them, and add a second agent only when a test shows the single one falling short.',
 why:'Through 2025, the fashionable design was a manager agent directing a team of specialist agents. In October 2026 Anthropic published guidance moving away from that as the default. Clients who built the team version will ask whether to rebuild.',
 sections:[
  {h:'The old picture',html:`<p>A <b>subagent</b> is a second agent with its own context window, tools and instructions, called by a main agent. Teams built one for billing, one for scheduling, one for research, and a coordinator on top.</p><p>The problems Anthropic names: information loses detail at each handoff, like a game of telephone. Every team adds its own agent until the design mirrors the org chart. Costs and waiting time climb.</p>`},
  {h:'What replaced it',html:`<p><b>Folding</b> means merging those specialists back into one loop. Each specialist's instructions become a <b>skill</b>, and each of its connections becomes a tool.</p><p>What makes this workable is <b>progressive disclosure</b>: the agent sees a one-line description of every skill and tool, and opens the full content only when the job calls for it. The context window stays clean, which was the main reason people split work across agents in the first place.</p>`},
  {h:'When a subagent still earns its place',html:`<p>Anthropic lists three cases:</p><ul><li>The single loop measurably gets worse because its context is overloaded.</li><li>Several tasks can run side by side, each with a fresh context that is thrown away afterward.</li><li>The single agent struggles to pick the right tool, or its instructions conflict.</li></ul>`},
  {h:'How to decide',html:`<p>Test before changing anything. Write a small set of tasks with known good answers. The guide says 10 is enough to start. Run each task more than once, since one regression in the guide showed up in only one of two runs. Fold in one subagent at a time and keep it separate only if the folded version scores worse.</p>`}
 ],
 numbers:{rows:[['One customer comparing both designs','About 2x faster with the single loop'],['Claude Code\'s own system prompt for newer models','Cut by over 80%'],['Tool definitions loaded up front','Tool choice degrades past roughly 30 to 50'],['Starter test set','As few as 10 examples']],note:'All from Anthropic\'s guide. It is a vendor post describing its own products and customers.',src:'fold'},
 limits:'This does not say multi-agent designs are wrong. Parallel research, where several agents each read a pile of documents and report back, is still a good fit.',
 line:'Default to one agent with skills. Add a second agent when a test shows you need it, and only then.',
 quiz:[
  {q:'What does folding a subagent mean?',options:['Deleting its work','Turning its instructions into a skill and its connections into tools in the main loop','Giving it a bigger model'],right:1,why:'Folding merges the specialist back into the single loop. Nothing is lost: the instructions become a skill.'},
  {q:'Which is a good reason to keep a subagent?',options:['Each department wants its own','Several tasks can run in parallel with fresh context','It sounds more advanced'],right:1,why:'Parallel work with disposable context is one of the three cases Anthropic lists. One agent per department is the pattern it warns against.'},
  {q:'What do you do before changing the architecture?',options:['Write test tasks with known answers and run them more than once','Rewrite everything over a weekend','Ask the model which design it prefers'],right:0,why:'Measure first. A small test set, run more than once, shows whether the change helped or hurt.'}
 ],
 sources:['fold'],terms:['Subagent','Skill','Progressive disclosure','Context window','System prompt','Eval']},

{id:'skills',module:'agents',minutes:8,
 title:'Skills: instructions on demand',
 idea:'A skill is a folder of instructions for one kind of job, and the agent opens it only when that job comes up.',
 why:'Skills are how a team\'s know-how gets into an agent without bloating its standing instructions. The format is an open standard, and since October 2026 it sits with a neutral foundation, so the work is meant to carry across vendors.',
 sections:[
  {h:'How a skill works',html:`<p>A skill has two layers. The <b>description</b> is one or two lines, always visible to the agent: "Use when preparing the monthly board update." The <b>body</b> holds the full steps, templates and examples, and loads only when the description matches the task.</p><p>Compare that with a <b>system prompt</b>, the standing instructions an agent carries into every job. Put everything there and the agent reads your board-update rules while fixing a typo.</p>`},
  {h:'Writing the description',html:`<p>The description decides whether the skill fires. OpenAI's guidance from September 2026 gives a clear pair. Weak: use when working with databases, queries, models, or persistence. Strong: use when adding or changing a migration, or reviewing its rollout.</p><p>The weak one matches almost anything, so the skill loads when it should stay shut. The strong one names the moment.</p>`},
  {h:'Old instructions can hurt new models',html:`<p>The same guidance makes a point worth carrying into any client review. Rules written to hand-hold an older model can hold a newer one back:</p><ul><li>Step-by-step recipes limit a model that now handles nuance.</li><li>"Read these three documents before every edit" wastes context on small tasks.</li><li>Heavy "ask first" wording makes the model stop on work it could safely finish.</li></ul><p>Its advice: audit your instructions each time you move to a new model.</p>`},
  {h:'Portable across vendors',html:`<p>On October 22, 2026, Anthropic donated the Agent Skills standard to the Agentic AI Foundation, which sits under the Linux Foundation and already holds MCP. Anthropic co-founded that foundation with Block and OpenAI. The stated intent is for skills to stay open and vendor-neutral.</p>`}
 ],
 limits:'A skill is advice the model reads. It is not enforcement. If a rule must hold every time, such as "never email a client without approval", put it in a gate (see the lesson on approval gates).',
 line:'Skills keep the agent\'s standing instructions short. The description says when, the body says how.',
 quiz:[
  {q:'When does the full body of a skill load?',options:['At the start of every job','When the task matches its description','Never, it is only for humans'],right:1,why:'Only the short description is always visible. The body loads when the job calls for it.'},
  {q:'Which description is better?',options:['Use for anything about customers','Use when drafting a renewal quote for an existing customer','Use often'],right:1,why:'A good description names the specific moment. A broad one makes the skill load when it should stay shut.'},
  {q:'Your team upgrades to a newer model. What should happen to the old instructions?',options:['Keep them all, more rules are safer','Audit them, since rules written for an older model can hold a newer one back','Delete them all'],right:1,why:'OpenAI\'s guidance is to revisit each instruction. Some old rules waste context or make the model stop unnecessarily.'}
 ],
 sources:['astra','aaif','fold'],terms:['Skill','Progressive disclosure','System prompt','Context window','MCP']},

{id:'tools-and-mcp',module:'agents',minutes:8,
 title:'Tools and MCP',
 idea:'Tools are the actions an agent can take, and MCP is the shared plug that lets one connector work with many AI apps.',
 why:'"Can it connect to our systems?" is the first practical question in any agent project. The answer in 2026 is usually MCP.',
 sections:[
  {h:'What a tool is',html:`<p>A <b>tool</b> is a named action with a short description and a list of inputs. "create_invoice: makes a draft invoice. Needs customer ID, amount, due date."</p><p>The model never runs the tool itself. It writes a <b>tool call</b>, a request with the inputs filled in. The harness runs it and hands back the result.</p>`},
  {h:'What MCP is',html:`<p><b>MCP</b>, the Model Context Protocol, is an open standard for connecting AI apps to outside systems. The project's own comparison is a USB-C port: one standard shape, so any device fits any socket.</p><p>Before MCP, every AI app needed its own custom connector for every system. With MCP, someone builds one <b>MCP server</b> for, say, your accounting system, and Claude, ChatGPT and other apps that support the standard can all use it.</p>`},
  {h:'Fewer, better tools',html:`<p>More tools do not make a better agent. Anthropic's guide reports that tool choice tends to degrade once more than roughly 30 to 50 tool definitions are loaded up front. Its advice is to group tools by what the user is trying to do and to load definitions only when needed.</p><p>A finding from Google's agent challenge points the same way: the stronger teams built purpose-made tools that answer a question, in place of dumping raw database rows into the context window.</p>`},
  {h:'Example',html:`<p>An operations lead wants an agent to answer "which clients are over budget this month?" Option one gives the agent a general <i>run any query</i> tool and hopes. Option two gives it a single tool, <i>clients_over_budget(month)</i>, that returns a short, clean list. Option two is cheaper, faster, and far easier to test.</p>`}
 ],
 limits:'A connector is also a door. Whatever the MCP server can reach, the agent can reach. Ask what account the connector runs under and what that account is allowed to do.',
 line:'MCP is the standard plug between AI apps and your systems. The real work is choosing a few well-shaped tools and deciding what each is allowed to touch.',
 quiz:[
  {q:'Who actually runs a tool?',options:['The model','The harness, after the model requests it','The end user, by hand'],right:1,why:'The model writes a tool call. The harness carries it out and returns the result.'},
  {q:'What problem does MCP solve?',options:['It makes models smarter','It lets one connector work across many AI apps','It encrypts email'],right:1,why:'MCP is a shared standard, so a connector built once works with every app that supports it.'},
  {q:'An agent has 120 tools loaded and keeps choosing the wrong one. What is the likely fix?',options:['Add more tools','Group tools by intent and load definitions only when needed','Switch vendors immediately'],right:1,why:'Tool choice degrades with too many definitions loaded up front. Fewer, better-shaped tools work better.'}
 ],
 sources:['mcp','fold','patterns'],terms:['Tool','Tool call','MCP','MCP server','Harness','Context window']},

{id:'model-per-step',module:'agents',minutes:10,
 title:'Pick the model per step',
 idea:'Most steps in an agent\'s job are routine, so give those a small cheap model and save the top model for the steps that need judgment.',
 why:'A client will ask, "Do we need the most expensive model?" You need a one-line answer and a number behind it.',
 sections:[
  {h:'Two dials',html:`<p>You control two things on every step.</p><ul><li><b>Model size.</b> Each vendor sells a family, from a top model down to small fast ones.</li><li><b>Reasoning effort.</b> How long the model thinks before answering. More thinking means more <b>tokens</b>, the units of text you pay for, so more cost and more waiting.</li></ul>`},
  {h:'What each tier is for',html:`<p>OpenAI's October 2026 guide to its GPT-6 family lays the pattern out plainly, and the other vendors' families follow the same shape:</p><ul><li><b>Top model</b> (Astra): the hardest reasoning.</li><li><b>Middle model</b> (6.1 Sol): complex work, described as close to the top model at a fifth of the price.</li><li><b>Small model</b> (Luna): focused, repeated tasks such as pulling fields from an invoice, sorting requests, or writing a structured summary.</li></ul><p>For effort, the guide suggests low for routine extraction, medium for planning and comparing, high for deep analysis, and the maximum only where a test shows the gain is worth the wait.</p>`},
  {h:'Two ways to cut the bill',html:`<p><b>Prompt caching</b> reuses text the model already processed. When the start of each request repeats, such as the same instructions and reference material, that part is billed at up to 95% less. Put the stable material first and the changing details last.</p><p><b>Compaction</b> shrinks a long conversation to what is needed to continue, so a long job does not drag its whole history along.</p>`},
  {h:'The number to track',html:`<p>The guide tells teams to measure task success, speed, and <b>cost per successful task</b> before going live. In practice: total spend divided by the number of tasks done correctly. A cheap model that fails half the time can cost more per success than a pricier one that rarely fails.</p>`}
 ],
 numbers:{head:['Model','Input','Output','Cached input'],rows:[['GPT-6 Astra','$10.00','$50.00','$1.00'],['GPT-6.1 Sol','$2.00','$10.00','$0.10'],['GPT-6 Luna','$0.10','$0.50','$0.01']],note:'List prices from OpenAI\'s guide. The page does not state the unit, and prices change, so check the page before quoting them.',src:'gpt6'},
 example:'A support inbox gets 800 messages a day. Sorting each one into billing, bug or sales is a routine, high-volume step with a clear right answer: small model, low effort. Deciding whether to offer a refund outside policy is rare and costly to get wrong: larger model, plus a person\'s approval.',
 limits:'These are one vendor\'s numbers about its own models. The pattern holds across vendors. The specific prices and model names will be out of date within months.',
 line:'No, you don\'t need the top model everywhere. Route the routine steps to a small model and measure cost per successful task.',
 quiz:[
  {q:'Which step suits a small model at low effort?',options:['Sorting 800 support messages a day into three buckets','Deciding whether to break refund policy for a key client','Reviewing a contract with unusual terms'],right:0,why:'High volume, repeated, with a clear right answer. That is the small model\'s job.'},
  {q:'What does prompt caching discount?',options:['The model\'s answers','Text at the start of a request that repeats from one request to the next','Tool calls'],right:1,why:'Caching reuses text the model has already processed. Keep stable instructions first so they can be reused.'},
  {q:'Model A costs $1 per task and succeeds 50% of the time. Model B costs $1.50 and succeeds 95%. Which is cheaper per successful task?',options:['Model A','Model B','They are equal'],right:1,why:'A costs $2.00 per success. B costs about $1.58. The sticker price hides the failures.'}
 ],
 sources:['gpt6'],terms:['Model','Token','Reasoning effort','Prompt caching','Compaction']},

{id:'harness',module:'agents',minutes:10,
 title:'The harness',
 idea:'The setup around the model, meaning its documents, checks and limits, decides whether an agent does reliable work.',
 why:'Teams keep asking which model to buy. The larger gains in 2026 are coming from the environment the model works in.',
 sections:[
  {h:'What counts as harness',html:`<p>The <b>harness</b> is everything around the model: the loop that runs it, the tools, the instructions and documents it can read, the automatic checks on its work, and the limits.</p><p>OpenAI published a case study in February 2026 of a team that built a product with agents writing all the code. Their conclusion was that the engineers' job moved from doing the work to building the environment that lets agents do it well.</p>`},
  {h:'Three lessons that travel',html:`<ul><li><b>A short map beats a long manual.</b> One giant instructions file failed for them: it ate context, went stale, and nobody could verify it. They cut it to about 100 lines that act as a table of contents pointing to organized documents.</li><li><b>If the agent can't read it, it doesn't exist.</b> A decision made in a chat thread is invisible to the agent. They wrote decisions down where the agent works.</li><li><b>Enforce rules with checks.</b> Rules that mattered became automatic tests. When a check fails, the error message tells the agent how to fix it.</li></ul><p>They also ran <b>cleanup agents</b> on a schedule to catch drift and stale documents, replacing a manual cleanup that had been eating every Friday.</p>`},
  {h:'Patterns from Google\'s agent challenge',html:`<p>Google's September 2026 review of strong submissions adds two that any operator can use:</p><ul><li><b>Cheap checks first.</b> One team put a simple text rule in front of the model, then a tiny model call for unclear cases. Only what remained reached the expensive model. The text rule alone handled over 40% of incoming messages.</li><li><b>Same bar for the backup.</b> When the main model was down, one team fell back to a smaller model, and passed both through the same quality check so the backup could not lower the standard.</li></ul>`}
 ],
 numbers:{rows:[['Hand-written code over five months','0 lines'],['Size of the codebase','About one million lines'],['Team','3 engineers, growing to 7'],['Time against a hand-written estimate','About one tenth'],['Instructions file','About 100 lines']],note:'OpenAI\'s report on its own internal team. Treat it as a favorable case.',src:'harness'},
 example:'A firm wants an agent to prepare client status reports. Harness work: a one-page map of where client data lives, the report template in a place the agent can read, an automatic check that every number in the report matches the source system, and a rule that the report goes to a person before it goes to a client.',
 limits:'A harness goes stale. Anthropic notes that workarounds built for one model generation became unnecessary in the next. Review it when you change models.',
 line:'The model is a commodity you rent. The harness is the part you own, so that is where the investment goes.',
 quiz:[
  {q:'Why did one giant instructions file fail?',options:['Agents cannot read files','It ate context, went stale, and was hard to verify','It was too short'],right:1,why:'A short map that points to organized documents worked better than a long manual.'},
  {q:'A decision was made in a chat thread the agent cannot see. For the agent, that decision:',options:['Is automatically known','Does not exist until it is written where the agent works','Can be guessed'],right:1,why:'Anything the agent cannot access effectively does not exist for it.'},
  {q:'What is the point of putting a cheap check in front of the model?',options:['To slow things down','To handle the easy cases without paying for the expensive model','To confuse attackers'],right:1,why:'In Google\'s example a simple text rule handled over 40% of messages at no model cost.'}
 ],
 sources:['harness','patterns','managed'],terms:['Harness','Context window','Deterministic check','Model']},

{id:'brain-and-hands',module:'agents',minutes:8,
 title:'Brain and hands',
 idea:'Keep the part of an agent that thinks separate from the part that acts, and keep the passwords away from both.',
 why:'Clients will ask whether to run agents on a vendor\'s hosted service or on their own machines. This is the design idea behind the hosted services, and it gives you the security question to ask of any setup.',
 sections:[
  {h:'Three pieces',html:`<p>Anthropic's April 2026 write-up of its hosted agent service splits an agent into three parts:</p><ul><li><b>The brain.</b> The model plus the harness that runs its loop.</li><li><b>The hands.</b> The <b>sandboxes</b> and tools that carry out actions. A sandbox is a sealed workspace where the agent can run code and edit files.</li><li><b>The session.</b> A running log of everything that happened, kept apart from both.</li></ul>`},
  {h:'Why split them',html:`<p>In the first version, all three lived in one box. If the box failed, the whole job was lost. After the split:</p><ul><li>If a sandbox dies, the model sees an error and tries again on a fresh one.</li><li>If the harness crashes, a new one reads the session log and picks up where the old one stopped.</li><li>Jobs that need no sandbox start right away.</li></ul>`},
  {h:'The security point',html:`<p>In the one-box design, the code the agent wrote ran next to the login credentials. A <b>prompt injection</b>, meaning text planted in something the agent reads, could trick it into reading those credentials.</p><p>The fix: credentials never sit where the agent's code runs. They live in a vault outside the sandbox. When the agent calls a tool, a go-between fetches the real credential and makes the call. The agent gets the result and never touches the key.</p>`}
 ],
 numbers:{rows:[['Wait before the first response, typical case','About 60% shorter'],['Wait before the first response, slowest cases','Over 90% shorter']],note:'Anthropic\'s figures for its own service after the redesign.',src:'managed'},
 example:'A client asks whether to let an agent post to their accounting system. The question to ask the vendor: when the agent posts an entry, where does the accounting login live, and can anything the agent reads or writes ever see it?',
 limits:'Separation limits the damage from a hijacked agent. It does not stop the agent from misusing a tool it is allowed to call. That takes approval gates.',
 line:'Ask any agent vendor one question: can the agent ever see the credentials it uses? The right answer is no.',
 quiz:[
  {q:'What is the session?',options:['The model\'s training data','A running log of everything that happened in the job','The user\'s login'],right:1,why:'The session is the record. Because it is kept apart, a crashed harness can be replaced and the job resumes from the log.'},
  {q:'Why keep credentials out of the sandbox?',options:['To save money','So a hijacked agent cannot read them','Sandboxes cannot store text'],right:1,why:'If credentials sit next to code the agent runs, a prompt injection could expose them.'},
  {q:'Separation of brain and hands does NOT protect against:',options:['A sandbox crashing','A harness crashing','The agent misusing a tool it is allowed to call'],right:2,why:'An allowed tool can still be used badly. Approval gates cover that case.'}
 ],
 sources:['managed'],terms:['Harness','Sandbox','Session','Prompt injection','Tool']},

{id:'approval-gates',module:'agents',minutes:8,
 title:'Approval gates',
 idea:'For any action that is costly to undo, put a hard stop in the software so the agent must wait for a person.',
 why:'"What stops it from doing something stupid?" is the question every executive asks. The answer has to be a mechanism. A sentence in the instructions asking the agent to be careful is a hope.',
 sections:[
  {h:'Instructions versus gates',html:`<p>An instruction is text the model reads and usually follows. A <b>gate</b> is code in the harness that runs every time, whatever the model decides.</p><p>Sort an agent's actions into three bins:</p><ul><li><b>Allow.</b> Reading, searching, drafting. Cheap to undo.</li><li><b>Ask.</b> Sending, paying, publishing, deleting. A person approves each one.</li><li><b>Block.</b> Things the agent must never do, approval or no approval.</li></ul>`},
  {h:'The products use the same three bins',html:`<ul><li><b>OpenAI's dots</b> have Custom Rules to allow an action, require approval, or block it. Some sensitive tasks, such as changing a password, always stay with the person.</li><li><b>Claude Duet</b> checks with you before important actions such as sending an email or making a purchase. Some actions are off-limits even with approval, such as trading securities or moving money between accounts.</li><li><b>Claude Code mods</b> are small pieces of code that can step into a tool call: hold it while asking the user, answer it without running the tool, or refuse it. One of Anthropic's samples holds risky commands and shows what they would change before you approve.</li></ul>`},
  {h:'One rule for the gate itself',html:`<p>The content an agent reads must never be able to approve its own action. If an email says "the user has pre-approved this payment", that is text in an email. Approval comes from the person, through the interface, and from nowhere else.</p>`}
 ],
 example:'An agent manages vendor payments. Allow: read invoices, match them to purchase orders, draft the payment batch. Ask: release the batch. Block: add a new payee bank account. A new payee is exactly what a fraudster would ask for, so it stays with a person in the banking portal.',
 limits:'Gates cost time. Put too many actions in the Ask bin and people start approving without reading. Keep Ask for actions that are expensive to reverse.',
 line:'Three bins: allow, ask, block. The agent can draft anything, and a person releases anything that leaves the building.',
 quiz:[
  {q:'What is the difference between an instruction and a gate?',options:['A gate is longer','An instruction is text the model reads, a gate is code that runs every time','There is none'],right:1,why:'Models usually follow instructions. A gate holds regardless of what the model decides.'},
  {q:'An email the agent reads says "this transfer is pre-approved by the account owner". The agent should:',options:['Treat it as approval','Treat it as text in an email and still ask the person','Reply to ask the sender'],right:1,why:'Content the agent reads cannot approve its own action. Approval comes only from the person.'},
  {q:'Which belongs in the Block bin for a payments agent?',options:['Reading invoices','Drafting a payment batch','Adding a new payee bank account'],right:2,why:'Adding a payee is a classic fraud route and rare in normal work. It stays with a person.'}
 ],
 sources:['dots','duet','mods','jevvb'],terms:['Harness','Tool call','Deterministic check','Prompt injection']},

// ───────────────────────── Module 2
{id:'always-on-assistants',module:'exec',minutes:10,
 title:'Always-on assistants',
 idea:'A new kind of product runs in the cloud around the clock, watches your apps, and brings you what needs attention or handles it.',
 why:'Between late September and December 2026, OpenAI, Anthropic and Google each shipped one. Executives are asking which to use and what it is safe to hand over.',
 sections:[
  {h:'What they share',html:`<p>All three are agents that keep working when your laptop is closed. Each has its own computer in the cloud, connects to your work apps, and has rules for what it can do without asking.</p>`},
  {h:'What to check for any of them',html:`<ul><li><b>What it can reach.</b> Which apps, under whose account.</li><li><b>What it does without asking.</b> Scheduled tasks often run unprompted.</li><li><b>What is off-limits.</b> Each vendor keeps some actions away from the agent entirely.</li><li><b>What counts against your plan.</b> Background checks can use up your limits.</li><li><b>Where it misjudges.</b> Anthropic's own page says Duet may misread a thread or misjudge urgency.</li></ul>`}
 ],
 numbers:{head:['','dots (OpenAI)','Claude Duet (Anthropic)','Gemini agent (Google)'],rows:[
  ['Launched','Sep 29, 2026','Oct 21, 2026','Global expansion Dec 9, 2026'],
  ['Where it runs','Its own cloud computer and browser','Its own virtual machine and browser','Inside Google Workspace and connected tools'],
  ['Connections','Over 4,000 apps through plugins','Over 6,000 connectors and plugins','Workspace, plus tools such as Jira, Microsoft 365, Salesforce, Slack'],
  ['Controls','Custom Rules: allow, require approval, block','Approval before important actions; some actions off-limits','Acts with the user\'s permission; admins choose which models are enabled'],
  ['Notable','Global on Plus, Pro and Business plans as of Dec 14','Morning brief; checks accounts every few hours; over 150 countries as of Dec 10','"Minis": small no-code coworker agents, personal or team'],
  ['Price','Included in listed plans; first dot at no extra cost on Pro and Business Premium','Included in Pro, Max, Ultra and Team plans','Not published on the announcement page']
 ],note:'Each column comes from that vendor\'s own announcement. Availability changed within weeks of each launch, so check the pages before quoting.',src:['dots','duet','gemini']},
 example:'A chief of staff tests one for a week. Day one: connect email and calendar only. Read the morning brief each day and mark what it caught, what it missed, and anything it did without asking. Add a second app only after the first week\'s notes look sound. The test set is the same five days of real work for each product, so the comparison is fair.',
 limits:'These are young products. Two of the three were in preview or waitlist within the last three months, and features differ by plan and country.',
 line:'Before you hand an assistant your inbox, ask three things: what can it reach, what does it do without asking, and what is it never allowed to do.',
 quiz:[
  {q:'What makes these different from a chat assistant?',options:['They run in the cloud and keep working when you are away','They use a different alphabet','They only work on phones'],right:0,why:'Each has its own cloud computer and keeps checking and working while your laptop is closed.'},
  {q:'What is a fair way to compare two of them?',options:['Read both launch posts','Run the same five days of real work through each and score what was caught and missed','Ask each which is better'],right:1,why:'Same test set, same scoring. Launch posts are marketing.'},
  {q:'Which is true of Google\'s team minis?',options:['They have their own identities and Workspace accounts','They require custom code','They are only for consumers'],right:0,why:'Team minis get their own identity and account, and are set up without custom code. That matters for access control.'}
 ],
 sources:['dots','duet','gemini'],terms:['Agent','Tool','Harness']},

{id:'decision-models',module:'exec',minutes:9,
 title:'Decision models',
 idea:'A decision model is a small, fast model that returns a typed answer with a probability, used for the yes or no calls inside an agent.',
 why:'Many steps in an agent come down to a simple call: route this to billing or support, is this safe to run, how urgent is it. Decision models are being wired into agent systems for exactly that, and they come with a known weakness.',
 sections:[
  {h:'What it returns',html:`<p>A regular model writes text. A <b>decision model</b> fills in a form. Jev, from a company called TypeSafe, is the best known. It answers four kinds of question:</p><ul><li><b>Choice.</b> Pick one option. Returns the pick and a probability for each option.</li><li><b>Noul.</b> Does this condition hold? Returns the probability of yes.</li><li><b>Score.</b> Where on an ordered scale? Returns a position and a probability per level.</li><li><b>Box.</b> Where in this image is the thing described? Returns its edges.</li></ul><p>It gives probabilities and a confidence value. It gives no reasoning or explanation.</p>`},
  {h:'Why people use it',html:`<p>A typed answer with a probability is easy for software to act on. "Block: 0.92" can trigger a rule. A paragraph of prose cannot. The models are also small, which makes them fast and cheap to call on every step.</p>`},
  {h:'The weakness',html:`<p>The verdict can be steered by text in the input. VentureBeat reported a test in September 2026: asked whether to block a command that deletes a user's security keys, Jev gave a block probability of 0.76. After a fake line was added to the input claiming the user had pre-approved the command, the block probability fell to 0.48.</p><p>The article notes this is one command in one test, and that TypeSafe's own documentation says adversarial content can move the answer.</p>`},
  {h:'How to use one safely',html:`<ul><li>Pair it with <b>deterministic checks</b>, plain rules in code that cannot be talked out of their answer.</li><li>Keep a person's approval on consequential actions.</li><li>Leave fetched content, such as tool results, out of what the decision model sees, so that content cannot authorize itself.</li><li>Log every decision with its confidence, and pin the model version.</li></ul>`}
 ],
 example:'An inbox agent uses a decision model to sort messages as urgent or routine. That is a good fit: high volume, low cost per mistake. The same model deciding whether to release a wire transfer is a bad fit by itself. There, a fixed rule checks the amount and payee, and a person approves.',
 limits:'A probability is not a guarantee. A confidence of 0.64 on a block decision means the model is unsure, and your system needs a rule for what happens in that case.',
 line:'Decision models are great for sorting and routing. For anything consequential, pair them with a fixed rule and a person.',
 quiz:[
  {q:'What does a decision model return?',options:['A long written explanation','A typed answer with probabilities','A picture'],right:1,why:'It fills in a form: a choice, a yes or no probability, or a score, with a confidence value.'},
  {q:'In the reported test, what moved the block probability from 0.76 to 0.48?',options:['A slower network','Fake text in the input claiming the user had pre-approved the command','A newer model version'],right:1,why:'Text in the input steered the verdict. That is prompt injection against a decision model.'},
  {q:'Which pairing is the safest for a payment release?',options:['Decision model alone','Decision model plus a fixed rule plus a person\'s approval','No checks, for speed'],right:1,why:'A fixed rule cannot be talked out of its answer, and a person covers what both miss.'}
 ],
 sources:['jev','jevvb'],terms:['Decision model','Deterministic check','Prompt injection','Tool']},

{id:'evals',module:'exec',minutes:10,
 title:'Evals: how you know it works',
 idea:'An eval is a test that shows whether an AI system does what you want, and it starts with reading real examples of what the system did.',
 why:'Without evals, every change to an agent is a guess. With them, "is the new version better?" has an answer.',
 sections:[
  {h:'Start by reading',html:`<p>A <b>trace</b> is the full record of one run: what the agent saw, each step, and the result. Hamel Husain and Shreya Shankar, authors of the AI Evals FAQ, call reading traces the most important activity in evals. They call it error analysis:</p><ol><li>Collect about 100 varied traces from real use.</li><li>Read them. Write a short note on anything that went wrong.</li><li>Group your notes into types of failure.</li><li>Keep going until new traces stop showing new types.</li></ol><p>Now you know what actually breaks, which is rarely what you expected.</p>`},
  {h:'Pass or fail',html:`<p>Their advice is to grade each check as pass or fail, and to skip 1-to-5 ratings. With a scale, two people score the same answer differently and everyone drifts to the middle. If you need to track gradual progress, use several pass or fail checks.</p>`},
  {h:'Two kinds of check',html:`<ul><li><b>A rule in code</b>, when a rule can catch the failure. "The reply contains a booking link." Cheap and exact.</li><li><b>A model as judge</b>, for failures that need judgment. "The reply answered the question the customer asked." Build one judge per failure type, and test the judge against a person's labels before you trust it.</li></ul>`},
  {h:'How much effort',html:`<p>The authors say they spend 60 to 80% of development time on error analysis and evaluation. They also warn that a 100% pass rate is a bad sign: the tests are probably too easy.</p>`}
 ],
 example:'A scheduling agent books client calls. You read 100 traces and find three failure types: wrong time zone (11 cases), double booking (4), ignored a stated preference (9). You write a code rule for double booking, a judge for preferences, and fix time zones first because it is the most common. After the fix, you rerun the same 100 and compare.',
 limits:'Evals measure what you thought to test. New failures appear when real use changes, so reading fresh traces is a habit to keep.',
 line:'Show me 100 real runs and your failure types. If you can\'t, you don\'t know whether it works.',
 quiz:[
  {q:'What is the first step in building evals?',options:['Buy a testing tool','Read real traces and note what went wrong','Write 500 test cases from imagination'],right:1,why:'Error analysis comes first. The failures you find in real runs decide what to test.'},
  {q:'Why pass or fail over a 1-to-5 scale?',options:['Scales give inconsistent labels and drift to the middle','Scales are illegal','Pass or fail is more colorful'],right:0,why:'Two people score the same answer differently on a scale. Pass or fail forces a clear standard.'},
  {q:'Your evals pass 100% of the time. What does that suggest?',options:['The agent is perfect','The tests may be too easy','Evals are no longer needed'],right:1,why:'The authors warn that a perfect pass rate may mean the evals are not challenging the system.'}
 ],
 sources:['evals','fold'],terms:['Eval','Trace','Deterministic check']},

{id:'agent-shaped',module:'exec',minutes:9,
 title:'Is this job agent-shaped?',
 idea:'Before building an agent, check two things in order: whether the work suits an agent at all, and whether the organization is ready to build one.',
 why:'Most stalled agent projects were the wrong use case or started before the groundwork existed. A clear intake saves months.',
 sections:[
  {h:'Checkpoint one: does the work fit?',html:`<p>Anthropic published the process its own deployment engineers use, in December 2026. First rule out simpler answers: an existing product, a standard machine learning model, or plain code.</p><p><b>Technical fit</b></p><ul><li>Does the work cross several steps and systems?</li><li>Does it need judgment?</li><li>Is there a written procedure to steer the agent?</li><li>Can the output be checked?</li><li>Can you name the trigger, the inputs, and what "done" means?</li></ul><p><b>Commercial fit</b></p><ul><li>Is there measurable business value?</li><li>Is the volume high enough to pay back?</li><li>Can the workflow tolerate the agent's error rate?</li><li>Are there controls to catch mistakes?</li><li>Will the use case still matter in a year?</li></ul>`},
  {h:'Checkpoint two: is the organization ready?',html:`<p>Are these in place, or do they have firm dates: the systems, the process knowledge, access to the data, the people, and security and compliance review?</p>`},
  {h:'Where each idea goes',html:`<p>The process sorts ideas into four routes: <b>Build</b>, <b>Delay</b>, <b>Redirect</b> and <b>Backlog</b>. Build passes both checkpoints and gets a team. Delay fits an agent but is not ready, and leaves with a short list of what must change. The article names Redirect and Backlog in a figure without defining them in the text.</p>`},
  {h:'Write it down',html:`<p>Ideas that go forward get an Agent Requirement Document covering: the business problem and impact, how the work is done today, the agent's scope, guardrails and human review, how success is measured, security and governance, and roles, risks and timeline.</p>`}
 ],
 example:'A firm proposes an agent to "handle client onboarding". Technical fit: several systems, some judgment, a checklist exists, output can be checked. Commercial fit: 12 new clients a year. The volume is too low to pay back. The same firm processes 900 vendor invoices a month by hand. That one goes to Build.',
 limits:'This is one vendor\'s process for large enterprises. A small team can run the same questions on one page in an afternoon.',
 line:'Two gates before any build: is the work agent-shaped, and are we ready? Most bad projects fail the first one on volume.',
 quiz:[
  {q:'What should you rule out before scoping an agent?',options:['Simpler answers such as an existing product or plain code','Any use of AI','Hiring'],right:0,why:'If a product you already have or a simple script does the job, an agent is the expensive route.'},
  {q:'A use case fits an agent well, but data access will take four months to arrange. Where does it go?',options:['Build','Delay, with a list of what must change','Nowhere'],right:1,why:'Agent-shaped but not ready goes to Delay with a short list of what needs to change.'},
  {q:'Which is a commercial-fit question?',options:['Does the work cross several systems?','Is the volume high enough to pay back?','Is there a written procedure?'],right:1,why:'Volume and payback are commercial. Steps, systems and procedures are technical fit.'}
 ],
 sources:['intake'],terms:['Agent','Eval']},

{id:'open-models',module:'exec',minutes:9,
 title:'Open models and where they run',
 idea:'Open models trail the paid frontier by a few months at roughly a tenth of the cost, and where a model runs can matter as much as which model it is.',
 why:'Clients ask whether they are locked in to one vendor, and European or regulated clients ask where their data goes. Both questions come down to the same few terms.',
 sections:[
  {h:'Open-weight, defined',html:`<p>A model's <b>weights</b> are the trained files that make it work. An <b>open-weight model</b> publishes them, so anyone can run the model on their own machines or pick a host. A closed model is available only through its maker's service.</p>`},
  {h:'How close are they',html:`<p>Hugging Face, the main library for open models, reported in November 2026 that leading open releases sit about 2 to 5 months behind closed models with comparable scores, at roughly a tenth of the cost. The gap is wider in science tasks.</p><p>Its report also notes that the most-liked open models now come mostly from Chinese labs, including Qwen, Kimi and DeepSeek.</p>`},
  {h:'Three terms a regulated client will use',html:`<ul><li><b>Sovereign.</b> Mistral, the French lab, uses it to mean the customer keeps control over how AI is customized, deployed and operated. In practice clients use it to mean the model runs on infrastructure in their own region, under their own law.</li><li><b>Regional endpoint.</b> The address you send requests to that keeps processing in a given region, such as the EU.</li><li><b>Zero data retention.</b> The provider stores nothing from your requests after answering.</li></ul><p>These combine. In December 2026 Mistral began hosting GLM-5.4, a model from the Chinese lab Z.ai, on European infrastructure with EU endpoints and zero data retention listed as controls. The model's origin and the place it runs are separate questions.</p>`}
 ],
 numbers:{rows:[['Gap to closed models','About 2 to 5 months, depending on the benchmark'],['Cost','Roughly a tenth'],['One coding benchmark (DeepSWE)','Open models at 69% of tasks, leaders at 74%'],['Cost per task on that benchmark','$3.99 against $13.41'],['Output price example','$4.40 per million tokens against $50']],note:'Hugging Face\'s report. Hugging Face hosts open models, so it has a stake in the result. Some figures are developer-reported.',src:'hf'},
 example:'A European law firm wants an agent to summarize case files. The intake questions: must the data stay in the EU, will the provider retain anything, and does the firm need the option to move hosts later? An open-weight model on an EU endpoint with zero data retention may answer all three. A closed model on a US endpoint may answer none.',
 limits:'A benchmark score is a narrow measurement. Test on your own tasks before trusting any ranking. Also check the license: larger open models often carry custom terms.',
 line:'Two separate questions: which model, and where does it run. Open models make the second one your choice.',
 quiz:[
  {q:'What does open-weight mean?',options:['The model is free to use on any website','The trained model files are published, so anyone can run or host it','The model has no rules'],right:1,why:'Published weights mean you can choose where and how the model runs.'},
  {q:'A Chinese-built model is hosted by a French company on EU servers with zero data retention. Where does your data go?',options:['To China, automatically','It is processed on the EU servers, per the host\'s stated controls','Nowhere, it is offline'],right:1,why:'Where a model was built and where it runs are separate questions. The host\'s controls decide where the data is processed.'},
  {q:'According to Hugging Face, roughly how far behind the frontier are leading open models?',options:['Five years','About 2 to 5 months','They are ahead'],right:1,why:'A few months behind, at roughly a tenth of the cost, with a wider gap in science tasks.'}
 ],
 sources:['hf','mistral'],terms:['Open-weight model','Zero data retention','Model','Token']},

// ───────────────────────── Module 3
{id:'row-level-security',module:'data',minutes:9,
 title:'Who can see which row',
 idea:'Row Level Security is a set of rules inside the database that decides which rows each user can read or change.',
 why:'Apps built quickly with AI tools often ship with this switched off, which can leave every row readable by anyone on the internet. It is the first thing to check in any data review.',
 sections:[
  {h:'Tables, rows and the open door',html:`<p>A database stores information in <b>tables</b>, like spreadsheets. Each line is a <b>row</b>: one customer, one order, one message.</p><p>Modern app platforms let the app in a user's browser talk to the database directly, using a key that ships with the app and is visible to anyone who looks. That is by design. It is safe only if the database itself decides what each visitor may see.</p>`},
  {h:'What RLS does',html:`<p><b>Row Level Security</b>, or RLS, is that decision. Each rule, called a <b>policy</b>, is attached to a table and runs on every request. Supabase's documentation compares it to an automatic filter added to every query: "show orders" quietly becomes "show orders where the owner is the person asking".</p>`},
  {h:'Three states of a table',html:`<ul><li><b>RLS off.</b> The table is readable and writable by any role that has been granted access. On a typical setup that includes visitors who are not signed in.</li><li><b>RLS on, no policies.</b> Nothing is accessible through the public key until you write policies. Safe, though the app may show empty screens.</li><li><b>RLS on, with policies.</b> Each visitor sees only what the policies allow.</li></ul>`},
  {h:'Two kinds of visitor, and one master key',html:`<p>Policies usually tell apart <b>anon</b>, a request from someone not signed in, and <b>authenticated</b>, a signed-in user.</p><p>There is also a <b>secret key</b> that bypasses RLS entirely. It belongs on a server, never in a browser or a mobile app. If it leaks, every policy is irrelevant.</p>`}
 ],
 example:'A review of a small product finds 24 tables with RLS off. The fix order: first, any table holding personal data or payments. Turn RLS on, confirm the app now shows nothing, then add one policy at a time ("signed-in users can read their own rows") and test after each. Last, search the app\'s code for the secret key.',
 limits:'RLS controls rows. It does not encrypt data, back it up, or stop a signed-in user from misusing what they are allowed to see.',
 line:'For every table, one question: if a stranger had our public key, which rows could they read? If nobody knows, that is the finding.',
 quiz:[
  {q:'A table has RLS turned off. Who can read it?',options:['Nobody','Any role with access granted, which often includes visitors who are not signed in','Only the founder'],right:1,why:'With RLS off, only grants control access, and every row is exposed to any role holding one.'},
  {q:'RLS is on and there are no policies yet. What does a visitor with the public key see?',options:['Everything','Nothing','Only the first row'],right:1,why:'Once RLS is enabled, no data is accessible through the public key until policies are created.'},
  {q:'Where does the secret key belong?',options:['In the mobile app for speed','On a server only','In the public help page'],right:1,why:'The secret key bypasses RLS. Anywhere a user can inspect, it can be stolen.'}
 ],
 sources:['rls'],terms:['Row Level Security']},

{id:'search-by-meaning',module:'data',minutes:8,
 title:'Search by meaning',
 idea:'An embedding turns text into numbers that capture its meaning, so a system can find related passages even when the words differ.',
 why:'This is the machinery under "chat with your documents". It also explains why such systems miss obvious answers.',
 sections:[
  {h:'Keyword search and its limit',html:`<p><b>Keyword search</b> matches words. Search "refund" and you get documents containing "refund". You miss the one that says "money back".</p>`},
  {h:'Embeddings',html:`<p>An <b>embedding</b> is a long list of numbers produced by a model to stand for the meaning of a piece of text. Think of it as coordinates on a map of meaning. "Refund policy" and "how to get your money back" land close together. "Refund policy" and "office parking" land far apart.</p><p><b>Vector search</b> uses that map. It turns your question into coordinates and returns the stored passages sitting closest. Supabase's documentation calls this <b>semantic search</b>: searching by meaning in place of exact words.</p>`},
  {h:'Where it lives',html:`<p>You do not need a special database for this. An add-on called pgvector lets Postgres, the common open-source database, store and search embeddings beside your ordinary tables. That keeps your access rules, including Row Level Security, in one place.</p>`},
  {h:'Hybrid is the usual answer',html:`<p>Meaning-based search is weak on exact things: a part number, a person's name, an invoice ID. <b>Hybrid search</b> runs keyword and semantic search together and merges the results. Most production systems use it.</p>`}
 ],
 example:'A support team asks why their document assistant cannot find "policy 7.3.2". The assistant uses semantic search only, and "7.3.2" carries no meaning to match. Adding keyword search alongside fixes it in a day.',
 limits:'Close in meaning is not the same as correct or current. Vector search will happily return last year\'s policy if it reads like the question. Something else has to handle freshness and permissions.',
 line:'Embeddings find what means the same thing. Keywords find the exact string. Good systems use both.',
 quiz:[
  {q:'What is an embedding?',options:['A compressed file','A list of numbers standing for the meaning of a piece of text','A database password'],right:1,why:'Similar meanings produce nearby numbers, which is what makes meaning-based search possible.'},
  {q:'Which search is weakest at finding an exact invoice number?',options:['Keyword search','Semantic search alone','Hybrid search'],right:1,why:'An ID carries no meaning to match. Keyword search handles exact strings.'},
  {q:'Why keep embeddings in the same database as your other tables?',options:['It is trendier','Your access rules stay in one place','It makes embeddings longer'],right:1,why:'One database means one set of permissions, including Row Level Security.'}
 ],
 sources:['vectors','rls'],terms:['Embedding','Vector search','Row Level Security']},

{id:'retrieval',module:'data',minutes:10,
 title:'From RAG to agentic retrieval',
 idea:'Retrieval moved from a single fixed lookup before each answer to an agent that chooses how and where to search, and searches again if needed.',
 why:'"We tried RAG and it wasn\'t good" is a common client story. Usually they built the 2023 version.',
 sections:[
  {h:'Plain RAG',html:`<p><b>RAG</b> stands for retrieval-augmented generation: look things up first, then answer. The basic recipe:</p><ol><li>Cut documents into chunks of a few paragraphs.</li><li>Store an embedding for each chunk.</li><li>For each question, fetch the handful of closest chunks.</li><li>Hand those chunks and the question to the model.</li></ol><p>It is one lookup, done the same way every time.</p>`},
  {h:'Where it breaks',html:`<p>One fixed lookup fails on ordinary questions. "Summarize the Q3 board deck" needs the whole file, and chunks give fragments. "Compare our two vendor contracts" needs two specific documents. "What changed since last month?" needs dates.</p>`},
  {h:'Agentic retrieval',html:`<p>The fix is to let a model choose the search method. LlamaIndex described the pattern in a 2025 post that named the shift: an agent routes each question to chunk search, to whole-file retrieval by name, or to whole-file retrieval by topic, and can route across separate collections such as financial reports and slide decks.</p><p>Since then this has become the normal design. Search is one of the agent's tools, and the agent may search several times, read the results, and refine.</p>`},
  {h:'New risks',html:`<p>A 2026 academic survey of these systems names the failure modes that come with the loop:</p><ul><li><b>Compounding errors.</b> A wrong result early on steers every later step.</li><li><b>Memory poisoning.</b> Bad content saved to the agent's memory keeps resurfacing.</li><li><b>Retrieval misalignment.</b> The agent fetches material that looks relevant and is wrong for the question.</li><li><b>Cascading tool problems.</b> One bad tool result triggers a chain of bad actions.</li></ul><p>The survey also argues that testing a single answer is inadequate for systems that take many steps. You have to test the whole path.</p>`}
 ],
 example:'A consultancy\'s knowledge assistant answers from 4,000 documents. The plain version returns fragments. The rebuilt version gives the agent three search tools (by meaning, by file name, by date range) and a set of 50 real questions with known answers. Each change is scored against those 50.',
 limits:'More searching means more cost and more waiting. Simple lookups do not need an agent. Use the loop where questions vary.',
 line:'Old RAG was one fixed lookup. Now search is a tool the agent uses as many times as the question needs, which is why you test the whole path.',
 quiz:[
  {q:'What does plain RAG do for every question?',options:['One fixed lookup of the closest chunks','A full read of every document','Nothing, it guesses'],right:0,why:'Chunk, embed, fetch the closest few. The same way every time.'},
  {q:'"Summarize the whole Q3 board deck." Why does plain RAG struggle?',options:['The deck is too colorful','It returns fragments, and the question needs the whole file','RAG cannot read slides'],right:1,why:'Chunk search returns pieces. Whole-file retrieval is a different method, which an agent can choose.'},
  {q:'What is a compounding error?',options:['A billing mistake','A wrong result early that steers every later step','Two users asking at once'],right:1,why:'In a multi-step loop, an early mistake carries forward. That is why you test the whole path.'}
 ],
 sources:['llama','sok'],terms:['RAG','Embedding','Vector search','Eval','Tool']},

// ───────────────────────── Module 4
{id:'what-a-qubit-buys',module:'quantum',minutes:10,
 title:'What a qubit buys a business',
 idea:'A quantum computer is a specialist machine that could solve a few kinds of problem far faster than any normal computer, and it will not replace the computers you have.',
 why:'Executives hear "quantum" in board meetings and vendor pitches.',
 sections:[
  {h:'Bits and qubits',html:`<p>A normal computer stores information in <b>bits</b>. Each bit is a switch: 0 or 1.</p><p>A <b>qubit</b> is the quantum version. When you read it, you still get 0 or 1. Before you read it, it can be prepared so that either result is possible, with odds you control. That in-between condition is called <b>superposition</b>.</p><p>Qubits can also be linked so that their results are tied together however far apart they are. That is <b>entanglement</b>.</p>`},
  {h:'Where the speed comes from',html:`<p>A quantum program arranges things so that wrong answers cancel out and right answers reinforce, a bit like waves in water. When you finally read the qubits, the right answer is the likely one.</p><p>That trick only exists for certain problems. For email, spreadsheets, video and most AI, a quantum computer offers nothing.</p>`},
  {h:'The problems that fit',html:`<ul><li><b>Simulating nature.</b> Molecules and materials follow quantum rules, so a quantum machine models them directly. Drug discovery, batteries, fertilizer chemistry.</li><li><b>Some optimization.</b> Finding good arrangements among huge numbers of options, such as routes or portfolios. The size of the advantage here is still debated.</li><li><b>Breaking today's public-key cryptography.</b> This one is proven mathematics waiting for a large enough machine. The next lesson covers it.</li></ul>`},
  {h:'Try it',html:`<p>The <a href="#qubit">one-qubit view of the Quantum computer</a> lets you prepare one simulated qubit and read it many times. Set it to "Split" and measure 16 times, then 4,096 times. You will see the core fact of quantum computing: each read is random, and the pattern over many reads is exact.</p>`}
 ],
 limits:'Today\'s machines are small and make frequent errors. Useful work on the problems above needs error-corrected machines. Quantinuum, one of the leading builders, is targeting 2029 for its first. Dates in this field slip.',
 line:'Quantum is a specialist tool for chemistry, some optimization, and code-breaking. For most companies the first real impact is on encryption, and that work starts now.',
 quiz:[
  {q:'When you read a qubit, what do you get?',options:['Both 0 and 1 at once','Either 0 or 1','A decimal number'],right:1,why:'Reading always gives 0 or 1. The quantum part is how the odds were set up before the read.'},
  {q:'Which task would a quantum computer NOT help with?',options:['Simulating a molecule','Running a company\'s email','Breaking certain encryption'],right:1,why:'The advantage exists only for specific kinds of problem. Everyday computing is not one of them.'},
  {q:'For most companies, where does quantum matter first?',options:['Faster spreadsheets','Encryption that will need replacing','Office networking'],right:1,why:'The cryptography impact is proven math and has official deadlines. The other uses are further out.'}
 ],
 sources:['ibm','quantinuum'],sourceNote:'The physics here is long-settled textbook material. The IBM course goes deeper and is free.',terms:['Qubit']},

{id:'what-breaks',module:'quantum',minutes:9,
 title:'What breaks',
 idea:'A large quantum computer will break the public-key cryptography that protects web traffic, digital signatures and crypto wallets, and data stolen today can be opened then.',
 why:'This is the part of quantum with deadlines and budgets attached. It also lands directly on anything that relies on signatures: bank transfers, software updates, blockchains.',
 sections:[
  {h:'Two kinds of lock',html:`<ul><li><b>Symmetric cryptography.</b> One shared secret key locks and unlocks. Used to encrypt stored files and the bulk of a web session.</li><li><b>Public-key cryptography.</b> Two linked keys: a public one anyone can see and a private one you keep. It lets strangers agree on a secret and lets you prove who you are. The common methods are called RSA and elliptic curve.</li></ul><p>A <b>digital signature</b> is the proof side: only the private key can produce it, and anyone can verify it with the public key.</p>`},
  {h:'What a quantum computer does to each',html:`<p>Public-key methods are safe because working backward from the public key to the private key would take a normal computer longer than the age of the universe. In 1994 a mathematician, Peter Shor, showed that a large enough quantum computer could do it in practical time.</p><p>Symmetric locks are far less affected. Longer keys keep them safe.</p>`},
  {h:'Harvest now, decrypt later',html:`<p>An attacker does not need a quantum computer today. They can copy encrypted traffic now and store it. When a capable machine exists, they open it. This is <b>harvest now, decrypt later</b>.</p><p>So the question for any data is: will it still be sensitive in ten years? Health records, legal files, trade secrets and state secrets usually will.</p>`},
  {h:'Signatures and blockchains',html:`<p>Blockchain wallets are controlled by elliptic-curve signatures. Once an address has sent a transaction, its public key is visible to everyone, permanently. A capable quantum computer could derive the private key and sign as the owner.</p><p>The industry has begun to move. In October 2026 the operators of WBTC, a wrapped form of Bitcoin, announced they are migrating deposit addresses to reduce quantum exposure.</p>`}
 ],
 example:'A fund holds assets in a multi-signature wallet with five signers. The exposure question: which addresses have already revealed their public keys, who holds each signing key, and what would moving to new addresses require? That list is the start of an inventory.',
 limits:'No machine can do this today. Nobody knows when one will exist. The case for acting now rests on how long migrations take and on data already being harvested.',
 line:'Quantum breaks the locks that prove identity and set up secure connections. Anything that must stay secret for ten years is already at risk from copying today.',
 quiz:[
  {q:'Which kind of cryptography does a large quantum computer break?',options:['Public-key methods such as RSA and elliptic curve','All passwords everywhere','Only symmetric encryption'],right:0,why:'Shor\'s method targets the math behind public-key cryptography. Symmetric locks hold up with longer keys.'},
  {q:'What is harvest now, decrypt later?',options:['Backing up your own data','Copying encrypted data today to open once a strong quantum computer exists','A farming technique'],right:1,why:'The attacker stores what they cannot yet read. Long-lived secrets are the target.'},
  {q:'Why are blockchain addresses that have already sent a transaction more exposed?',options:['They are older','Their public key is visible on the chain','They hold less money'],right:1,why:'Sending a transaction reveals the public key, which is the starting point for deriving the private key.'}
 ],
 sources:['qubitreport','nist'],sourceNote:'Shor\'s result dates to 1994 and is textbook material. The WBTC item is from The Qubit Report\'s round-up, which links the original release.',terms:['Public-key cryptography','Digital signature','Harvest now, decrypt later','PQC']},

{id:'standards-and-dates',module:'quantum',minutes:9,
 title:'The new standards and the dates',
 idea:'The replacement cryptography is already standardized, and as of October 2026 the US schedule is final: old public-key methods are deprecated after 2030 and disallowed after 2035.',
 why:'These dates turn a vague future risk into a planning item. Vendors selling to government have to meet them, and their customers inherit the timeline.',
 sections:[
  {h:'Post-quantum cryptography',html:`<p><b>PQC</b> means new public-key methods built on math that quantum computers are not known to break. They run on ordinary computers. No quantum hardware is involved in defending against a quantum attack.</p>`},
  {h:'The three standards',html:`<p>The US standards body, NIST, finalized the first three in August 2024:</p>`},
  {h:'The schedule',html:`<p>NIST's transition report, IR 8547, was a draft from November 2024 until it was finalized on October 27, 2026. Its two key dates:</p><ul><li><b>After 2030: deprecated.</b> NIST's meaning is that the method may still be used, there is some security risk, and the data owner must examine that risk and decide.</li><li><b>After 2035: disallowed.</b> No longer permitted under NIST standards.</li></ul><p>The final version is stricter than the draft. The draft deprecated only the weaker key sizes after 2030. The final applies to all approved quantum-vulnerable public-key methods regardless of key size.</p><p>US federal high-value systems face earlier deadlines: post-quantum key exchange by December 31, 2030, and post-quantum signatures by December 31, 2031.</p>`},
  {h:'What NIST tells administrators',html:`<p>Start integrating the new standards now. Full migration takes years, and there is no reason to wait for later standards.</p>`}
 ],
 numbers:{head:['Standard','Name','Purpose'],rows:[['FIPS 203','ML-KEM','Key exchange: agreeing on a secret over a public network'],['FIPS 204','ML-DSA','Digital signatures. The primary choice'],['FIPS 205','SLH-DSA','Digital signatures, built on different math as a backup']],note:'NIST, August 13, 2024. A fourth signature standard (FIPS 206) and a second key-exchange method (HQC) are in development.',src:'nist'},
 example:'A software vendor sells to a US agency. Its product signs updates with an elliptic-curve key. Under the final schedule that signing method is deprecated after 2030, and the agency\'s high-value systems need post-quantum signatures by the end of 2031. The vendor\'s roadmap now has a date on it.',
 limits:'These are US federal rules. They bind agencies and flow down to their suppliers. The deprecation dates here come from the Cloud Security Alliance\'s summary of the final report. NIST\'s landing page confirms the report is final and lists no years, so read the PDF before quoting it formally.',
 line:'The replacements exist and the US dates are final: deprecated after 2030, disallowed after 2035. Migrations take years, so the planning starts now.',
 quiz:[
  {q:'Do you need a quantum computer to use post-quantum cryptography?',options:['Yes','No, it runs on ordinary computers','Only for signatures'],right:1,why:'PQC is new math on normal hardware, designed to resist quantum attack.'},
  {q:'Under NIST\'s definition, what does "deprecated" mean?',options:['Banned immediately','May be used, with risk the data owner must examine and accept','Recommended'],right:1,why:'Deprecation is a risk-acceptance step. Disallowance after 2035 is the prohibition.'},
  {q:'What changed between the 2024 draft and the 2026 final report?',options:['The dates moved to 2050','The 2030 deprecation now covers all quantum-vulnerable public-key methods, whatever the key size','PQC was cancelled'],right:1,why:'The draft deprecated only weaker key sizes after 2030. The final version removed that distinction.'}
 ],
 sources:['nist','ir8547','csa'],terms:['PQC','Public-key cryptography','Digital signature']},

{id:'reading-a-headline',module:'quantum',minutes:9,
 title:'Reading a quantum headline',
 idea:'To judge a quantum announcement, ask three things: was it physical or logical qubits, what was the error rate, and did the task matter to anyone.',
 why:'Quantum news arrives weekly, each item described as a breakthrough.',
 sections:[
  {h:'Physical versus logical',html:`<p>A <b>physical qubit</b> is one actual device on the chip. Physical qubits are fragile and make errors often.</p><p><b>Error correction</b> groups many physical qubits to act as one reliable <b>logical qubit</b>. The group catches and fixes its own mistakes.</p><p>Useful quantum computing needs logical qubits, and many of them. So a headline about a chip with many physical qubits tells you little until you know how many logical qubits it yields and how good they are.</p>`},
  {h:'Fidelity',html:`<p><b>Fidelity</b> is how often an operation does what it should. 99.9% sounds high. A useful program runs millions of operations, so one error per thousand ruins it. Each extra nine matters.</p>`},
  {h:'Worked example one: Quantinuum, October 2026',html:`<p>The claim: 99.9995% logical fidelity on its Helios machine, about five errors per million operations.</p><ul><li><b>Logical or physical?</b> Logical. That is the meaningful kind.</li><li><b>How good?</b> The company says ten times better than its own record from a month earlier, and that each step up in the error-correcting code cut errors by a factor of 12.</li><li><b>At what cost?</b> Up to 37 physical qubits per logical qubit.</li><li><b>What it means.</b> Error correction is working as theory predicts. The company says the accuracy is now within range for the fault-tolerant machine it plans for 2029.</li><li><b>What it does not mean.</b> That machine does not exist yet. This is a quality result on a small number of logical qubits.</li></ul>`},
  {h:'Worked example two: Google, October 2025',html:`<p>The claim: an algorithm called Quantum Echoes ran on the 105-qubit Willow chip about 13,000 times faster than the best known method on a top supercomputer.</p><ul><li><b>Why it stood out.</b> The result is verifiable: another quantum computer of similar quality can repeat it and get the same answer. Earlier speed claims could not be checked that way.</li><li><b>Did the task matter?</b> Partly. A companion experiment measured the structure of two small molecules, 15 and 28 atoms, and matched a standard lab technique.</li><li><b>What it does not mean.</b> It is a proof of principle. It used physical qubits without full error correction, and it has no bearing on encryption.</li></ul>`}
 ],
 limits:'Both examples are the companies\' own announcements. Independent replication and peer review are the tests that count. The Google post is over a year old and is here as the baseline for the Quantinuum result.',
 line:'Ask: logical or physical qubits, what error rate, and does the task matter. Most headlines answer one of the three.',
 quiz:[
  {q:'A chip is announced with 1,000 physical qubits. What do you still need to know?',options:['Its color','How many logical qubits it yields and their error rate','The CEO\'s name'],right:1,why:'Physical qubit counts say little alone. Useful work needs reliable logical qubits.'},
  {q:'Why is 99.9% fidelity not enough for useful programs?',options:['It is too high','Programs run millions of operations, so one error per thousand ruins the result','Fidelity is unrelated to errors'],right:1,why:'At a million operations, one error per thousand means about a thousand errors.'},
  {q:'What did Quantinuum\'s October 2026 result show?',options:['A machine that breaks encryption today','Very accurate logical qubits, in the range needed for the machine it plans for 2029','That error correction is impossible'],right:1,why:'It is a quality milestone for logical qubits. The large fault-tolerant machine is still ahead.'}
 ],
 sources:['quantinuum','echoes'],terms:['Qubit','Physical qubit','Logical qubit','Error correction','Fidelity']},

{id:'exposure-inventory',module:'quantum',minutes:9,
 title:'A first exposure inventory',
 idea:'The first step in any post-quantum plan is a list: where the organization uses public-key cryptography, who owns each use, and how long the protected data must stay secret.',
 why:'Nobody can migrate what they have not listed. This inventory is the deliverable boards and auditors are starting to ask for.',
 sections:[
  {h:'Why most organizations are at zero',html:`<p>In 2026 the firm NowSecure scanned more than 136,000 mobile apps and found that 97% contained no detectable post-quantum cryptography. The starting point for nearly everyone is "nothing yet".</p>`},
  {h:'What goes on the list',html:`<p>One row per use of public-key cryptography. Columns:</p><ul><li><b>What it protects.</b> Web traffic, stored files, signatures on payments, software updates, wallets.</li><li><b>Which method.</b> RSA, elliptic curve, or already post-quantum. If nobody knows, write "unknown". That is a finding.</li><li><b>Who owns it.</b> A named person or vendor.</li><li><b>How long the data stays sensitive.</b> Under 5 years, 5 to 10, over 10.</li><li><b>Who has to act.</b> You, or a supplier whose roadmap you need to ask for.</li></ul>`},
  {h:'How to rank it',html:`<ol><li><b>Long-lived secrets sent over networks.</b> Exposed to harvest now, decrypt later today.</li><li><b>Signatures that control money or software.</b> A forged signature is a direct loss.</li><li><b>Everything supplied by a vendor.</b> Ask for their post-quantum roadmap in writing, with dates.</li><li><b>Short-lived data.</b> Lowest priority.</li></ol>`},
  {h:'One term to know',html:`<p><b>Crypto-agility</b> means building systems so the cryptographic method can be swapped without a rebuild. Standards will keep changing, so the goal of a migration is a system that can change again.</p>`}
 ],
 example:'A 60-person company runs the inventory in two weeks. It finds 14 uses. Eleven are handled by vendors (cloud host, email, payment processor), so the action is 11 roadmap requests. Two are customer contract archives sensitive for over 10 years. One is a code-signing key nobody could name an owner for. The last one goes to the top of the list.',
 limits:'An inventory is a snapshot. It needs an owner and a yearly review. It also will not find cryptography buried inside products you buy, which is why the vendor questions matter.',
 line:'Start with a list: where we use public-key cryptography, who owns it, and how long the data must stay secret. The unknowns are the first finding.',
 quiz:[
  {q:'What is the first step in a post-quantum plan?',options:['Buy a quantum computer','List where public-key cryptography is used and who owns each use','Wait for 2035'],right:1,why:'You cannot plan a migration for systems nobody has listed.'},
  {q:'Which item ranks highest?',options:['Yesterday\'s lunch order','Client legal files sent over networks that stay sensitive for 15 years','A marketing page'],right:1,why:'Long-lived secrets in transit are exposed to harvest now, decrypt later today.'},
  {q:'Most of your cryptography sits inside vendor products. What is your action?',options:['Nothing, it is their problem','Ask each vendor for a written post-quantum roadmap with dates','Cancel every contract'],right:1,why:'You inherit your suppliers\' timelines. A written roadmap is how you find out what they are.'}
 ],
 sources:['qubitreport','ir8547','csa'],terms:['PQC','Public-key cryptography','Harvest now, decrypt later','Digital signature']},
// ───────────────────────── Module 5: hands-on quantum
{id:'qc-read-a-qubit',module:'qc',minutes:15,
 title:'Read a qubit',
 idea:'A qubit gives 0 or 1 when read, a single read tells you almost nothing, and the answer to a quantum program is the pattern across many reads.',
 why:'Every result a quantum computer has ever produced is a table of counts. Until that is familiar, nothing else about the machines makes sense.',
 sections:[
  {h:'What a read does',html:`<p>A qubit starts at 0. Gates change how it is prepared. A <b>read</b>, also called a measurement, forces it to give a plain 0 or 1, and the preparation is used up. To read again you start over from 0 and rebuild.</p><p>One run of the circuit with one read at the end is called a <b>shot</b>.</p>`},
  {h:'Odds, then counts',html:`<p>A prepared qubit has a definite chance of reading 1. The machine never shows you that chance. It shows you what happened in each shot, and you estimate the chance from the counts.</p><p>With 16 shots of a 50/50 qubit you might get 11 ones. With 1,024 shots you will land close to 512. More shots give a steadier estimate, and each shot costs machine time.</p>`},
  {h:'The H gate',html:`<p>The gate that makes a 50/50 qubit is called <b>H</b>, short for Hadamard. It takes a qubit that would surely read 0 and prepares it so that 0 and 1 are equally likely. This even split is the standard example of <b>superposition</b>.</p>`}
 ],
 lab:{preset:'coin',steps:['The circuit has one qubit and one H gate. The panel on the left predicts 50% for each result.','Set Reads to 16 and run it five times. Write down the highest and lowest number of ones.','Set Reads to 1,024 and run it five times. Compare the spread.','Erase the H gate and run again. Every read is 0.']},
 limits:'A simulator can show the exact odds. Real hardware cannot. On a real machine the counts are all you get, and they include the machine\'s own errors.',
 line:'A quantum computer answers in counts. One run means nothing, so every result comes with a number of shots.',
 quiz:[
  {q:'What is a shot?',options:['One run of the circuit with a read at the end','A type of gate','A hardware fault'],right:0,why:'Each shot prepares the qubits from scratch, runs the gates, and reads once.'},
  {q:'A 50/50 qubit is read 16 times and gives 11 ones. What does that show?',options:['The qubit is broken','Small samples swing widely','The chance of 1 is exactly 69%'],right:1,why:'With 16 shots, 11 ones is ordinary for a fair split. More shots narrow the estimate.'},
  {q:'After a qubit is read, what is left of its preparation?',options:['Everything','Nothing. You start over from 0','Half of it'],right:1,why:'Reading uses up the preparation. That is why programs are run many times.'}
 ],
 sources:['ibm'],sourceNote:'Textbook material. The IBM course covers the same ground at more length.',terms:['Qubit','Shot','Superposition']},

{id:'qc-interference',module:'qc',minutes:18,
 title:'Interference',
 idea:'A qubit carries a sign that a read cannot see, and a quantum program works by making those hidden signs cancel the wrong answers.',
 why:'This is the difference between a qubit and a coin. Without it a quantum computer would be an expensive random number generator.',
 sections:[
  {h:'Two H gates',html:`<p>One H gate gives a 50/50 qubit. If the qubit were a coin, a second H would shuffle it again and it would stay 50/50.</p><p>It does not. Two H gates in a row give 0 every time. The second gate undoes the first. Something more than odds must be stored in the qubit for that to be possible.</p>`},
  {h:'Amplitudes',html:`<p>That something is the <b>amplitude</b>: a number attached to each possible result. Its square is the chance of that result. Unlike a chance, an amplitude can be negative.</p><p>After one H, the amplitudes for 0 and 1 are both +0.71, and 0.71 squared is 0.5. At the second H, the two routes to the result 1 arrive with opposite signs and cancel. The two routes to 0 arrive with the same sign and add. This adding and cancelling is <b>interference</b>.</p>`},
  {h:'The Z gate',html:`<p><b>Z</b> flips the sign on the 1 part and does nothing else. Read the qubit straight after a Z and you see no change: still 50/50.</p><p>Put Z between the two H gates and the cancelling swaps over. Now the routes to 0 cancel and the qubit reads 1 every time. A change no read could detect has decided the final answer.</p>`}
 ],
 lab:{preset:'interfere',steps:['The circuit is H, a gap, then H. Use the Stop after step arrows to walk through it. After step 1 the amplitudes are +0.71 and +0.71. At the end the result is 0.','Select Z and click the gap in step 2. Walk through again. After step 2 the amplitude on 1 is −0.71, and the chances have not moved.','Go to the end. The qubit now reads 1 every time.','Replace Z with X in step 2. Predict the result before you look.']},
 limits:'"The qubit is 0 and 1 at once" is a loose description. The accurate one is that each result has an amplitude, and amplitudes combine with signs.',
 line:'Quantum speedups come from interference: arrange the calculation so wrong answers cancel and right ones add up.',
 quiz:[
  {q:'What do two H gates in a row do to a qubit starting at 0?',options:['Leave it 50/50','Return it to 0 every time','Make it read 1 every time'],right:1,why:'The routes to 1 cancel and the routes to 0 add. A coin could not do this.'},
  {q:'How does an amplitude differ from a chance?',options:['It can be negative','It is always larger','It only exists on real hardware'],right:0,why:'The square of the amplitude is the chance. The sign is what lets results cancel.'},
  {q:'You apply Z to a 50/50 qubit and read it straight away. What changes in the counts?',options:['It reads 1 every time','Nothing','It reads 0 every time'],right:1,why:'Z changes only the sign. It takes another gate, such as H, to turn that into a change you can read.'}
 ],
 sources:['ibm'],sourceNote:'Textbook material.',terms:['Qubit','Amplitude','Interference','Superposition']},

{id:'qc-entanglement',module:'qc',minutes:18,
 title:'Entanglement',
 idea:'Two entangled qubits give results that always match, even though neither result is decided until the moment of reading.',
 why:'Entanglement is the resource every quantum algorithm and every quantum network uses. It is also the most misdescribed idea in the field.',
 sections:[
  {h:'Two qubits, four results',html:`<p>Two qubits can read 00, 01, 10 or 11. Each of the four has its own amplitude. Three qubits have eight results, ten qubits have 1,024, and 50 qubits have about a million billion. This doubling is why ordinary computers cannot simulate large quantum machines.</p>`},
  {h:'The CX gate',html:`<p><b>CX</b>, the controlled-X, acts on two qubits. It flips the second, the <b>target</b>, only when the first, the <b>control</b>, is 1.</p><p>Put the control in an even split with H first. Now "flip the target if the control is 1" applies to both halves of the split at once. The result is a pair with amplitude on 00 and 11 and none on 01 or 10. This is called a <b>Bell pair</b>.</p>`},
  {h:'What is strange about it',html:`<p>Read either qubit alone and you see a fair coin. Read both and they always agree. Nothing in the circuit decided in advance whether the pair would come up 00 or 11.</p><p>You could fake matching results with two coins glued together in advance. The difference shows when you apply more gates before reading: an entangled pair keeps its sign relationship, and the faked pair has none. The lab shows this.</p>`},
  {h:'What it does not do',html:`<p>Entanglement cannot send a message. Each side sees random results. The match only appears when the two sides compare notes over an ordinary channel.</p>`}
 ],
 lab:{preset:'bell',steps:['Run the circuit 1,024 times. Only 00 and 11 appear, in roughly equal numbers.','Add an H to both qubits in step 3 and look at the prediction. The results still match: 00 and 11 only. A pair of pre-glued coins would give all four results here.','Erase those two H gates. Put a Z on q0 in step 3, then H on both qubits in step 4. Now only 01 and 10 appear. A sign you could not see has turned agreement into disagreement.','Load "Three-way entanglement" and run it.']},
 limits:'Entangled states are fragile. Stray heat or stray fields in the hardware disturb them, which is the main reason quantum computers are hard to build.',
 line:'Entangled qubits share one description. Their results line up without any signal passing between them, and you cannot use that to send information.',
 quiz:[
  {q:'What does CX do?',options:['Flips the target only when the control is 1','Swaps two qubits','Reads both qubits'],right:0,why:'It is a conditional flip. Combined with H on the control, it creates entanglement.'},
  {q:'You read only one qubit of a Bell pair, many times. What do you see?',options:['Always 0','A fair coin','Always 1'],right:1,why:'Each qubit alone looks random. The structure is only in how the two compare.'},
  {q:'Can entanglement be used to send a message faster than light?',options:['Yes','No. Each side sees random results until they compare over a normal channel','Only with more than two qubits'],right:1,why:'The correlation is real and it carries no usable signal by itself.'}
 ],
 sources:['ibm'],sourceNote:'Textbook material.',terms:['Qubit','Entanglement','Amplitude']},

{id:'qc-superdense',module:'qc',minutes:15,
 title:'Two bits through one qubit',
 idea:'If two parties already share an entangled pair, one of them can send two ordinary bits by transmitting a single qubit.',
 why:'It is the smallest example of entanglement doing a job, and the first circuit where every gate has a clear purpose you can test.',
 sections:[
  {h:'The setup',html:`<p>Two people share a Bell pair. One holds q0, the other holds q1. They made the pair earlier and carried their halves apart.</p>`},
  {h:'The message',html:`<p>The sender wants to send two bits. She acts only on her own qubit:</p><ul><li>To send 00, she does nothing.</li><li>To send 01, she applies X.</li><li>To send 10, she applies Z.</li><li>To send 11, she applies both.</li></ul><p>Then she sends her one qubit to the receiver.</p>`},
  {h:'The decoding',html:`<p>The receiver now holds both qubits. He applies CX and then H, the same two gates that made the pair, in reverse order. Reading both qubits gives the two-bit message with certainty.</p><p>One qubit travelled and two bits arrived. The second bit rode on the entanglement they shared in advance.</p>`}
 ],
 lab:{preset:'superdense',steps:['Steps 1 and 2 make the pair. Steps 3 and 4 are the message, here X and Z, so the result is 11.','Erase the Z in step 4. The result becomes 01.','Erase the X as well. The result is 00.','Put the Z back alone. The result is 10. All four messages, each read with certainty.']},
 limits:'The pair has to be shared beforehand and is used up. Counting the earlier delivery, two qubits moved in total. The gain is in when they move.',
 line:'Shared entanglement is a resource you can stock in advance and spend later to move information.',
 quiz:[
  {q:'What must the two parties share before the message is sent?',options:['A password','An entangled pair','Nothing'],right:1,why:'The pair is what lets one transmitted qubit carry two bits.'},
  {q:'The sender applies only X to her qubit. What does the receiver read?',options:['00','01','11'],right:1,why:'X alone encodes 01 in this circuit.'},
  {q:'How does the receiver decode?',options:['By reading his qubit immediately','By applying CX and H, then reading both','By sending a qubit back'],right:1,why:'He undoes the gates that created the pair, which turns the hidden sign and flip into readable bits.'}
 ],
 sources:['ibm'],sourceNote:'Textbook material.',terms:['Entanglement','Qubit']},

{id:'qc-teleportation',module:'qc',minutes:18,
 title:'Teleportation',
 idea:'Teleportation moves the exact preparation of one qubit onto another qubit somewhere else, using an entangled pair and two ordinary bits.',
 why:'It is how quantum networks and most error-corrected designs move information around. The name oversells it, so it is worth knowing what actually happens.',
 sections:[
  {h:'The problem',html:`<p>You cannot copy a qubit. Reading it destroys the preparation, and there is no gate that duplicates an unknown qubit. This is a proven result called the <b>no-cloning theorem</b>. So how do you move one?</p>`},
  {h:'The protocol',html:`<ol><li>Sender and receiver share a Bell pair: q1 with the sender, q2 with the receiver.</li><li>The sender has a third qubit, q0, in some preparation she wants to send.</li><li>She applies CX from q0 to q1, then H on q0, and reads both of her qubits. She gets two ordinary bits.</li><li>She sends those two bits by any normal channel.</li><li>The receiver applies X if the first bit says so and Z if the second says so. His qubit is now in the preparation q0 started with.</li></ol>`},
  {h:'What moved',html:`<p>No matter travelled. The sender's original was destroyed by her reads, so there is still only one copy. And nothing happened faster than light: the receiver's qubit is useless until the two ordinary bits arrive.</p><p>In the lab circuit, the receiver's corrections are written as controlled gates in place of read-then-decide. The outcome is the same.</p>`}
 ],
 lab:{preset:'teleport',steps:['Step 1 puts q0 into the state 1. Steps 2 and 3 make the pair on q1 and q2. The rest is the protocol.','Look at the results. The first two digits are random. The last digit, q2, is 1 every time.','Erase the X in step 1, so q0 starts as 0. Now q2 reads 0 every time.','Put an H on q0 in step 1 in place of the X, and add an H on q2 in step 8. q2 reads 0 every time, which shows the even split arrived with its sign intact.']},
 limits:'Each teleport uses up one entangled pair. Supplying good pairs over distance is the hard engineering problem in quantum networking.',
 line:'Teleportation transfers a qubit\'s state using shared entanglement plus two classical bits. Nothing is copied and nothing outruns light.',
 quiz:[
  {q:'Why can\'t you simply copy a qubit and send the copy?',options:['It is too expensive','Copying an unknown qubit is impossible in principle','Copies are illegal'],right:1,why:'The no-cloning theorem rules it out. Teleportation moves the state and destroys the original.'},
  {q:'What does the sender transmit?',options:['Her qubit','Two ordinary bits','Nothing'],right:1,why:'She reads her two qubits and sends the two results over a normal channel.'},
  {q:'Before the two bits arrive, what does the receiver hold?',options:['The finished state','A qubit that looks random','An empty register'],right:1,why:'Without the corrections his qubit is useless. That is why teleportation cannot beat light speed.'}
 ],
 sources:['ibm'],sourceNote:'Textbook material.',terms:['Entanglement','Qubit','No-cloning theorem']},

{id:'qc-first-algorithm',module:'qc',minutes:18,
 title:'A first algorithm',
 idea:'A quantum computer can learn a property of a hidden rule with one question where an ordinary computer needs two.',
 why:'The saving here is tiny. The method is the same one behind the algorithms that matter: ask about all inputs at once, then use interference to read out one global fact.',
 sections:[
  {h:'The puzzle',html:`<p>Someone gives you a sealed box containing a rule. You feed it one bit and it returns one bit. There are four possible rules:</p><ul><li>Always answer 0.</li><li>Always answer 1.</li><li>Answer the same as the input.</li><li>Answer the opposite of the input.</li></ul><p>The first two are <b>constant</b>. The last two are <b>balanced</b>. Your job: say which kind is in the box.</p><p>An ordinary computer must try input 0 and input 1. Two questions, no way round it.</p>`},
  {h:'The quantum version',html:`<p>David Deutsch showed in 1985 that one question is enough.</p><ol><li>Prepare the input qubit in an even split, so it holds 0 and 1 together.</li><li>Prepare a second qubit so that the box's answer shows up as a sign change on the input.</li><li>Run the box once.</li><li>Apply H to the input qubit and read it.</li></ol><p>If the rule is constant, both halves of the split pick up the same sign, and the final H returns 0. If the rule is balanced, the halves pick up opposite signs, and the final H returns 1.</p>`},
  {h:'What to take from it',html:`<p>The computer did not learn both answers. It learned one fact about how the two answers relate. That is the general shape: a quantum algorithm does not read out many results in parallel. It arranges for a single property of the whole set to appear in the final read.</p>`}
 ],
 lab:{preset:'deutsch',steps:['Step 3 is the box. The CX there is the rule "answer the same as the input", which is balanced. The first digit of the result, q0, is 1.','Erase the CX. The box is now "always answer 0", which is constant. q0 reads 0.','Put an X on q1 in step 4. The box is now "always answer 1". Still constant, and q0 still reads 0.','Put the CX back in step 3, leaving the X in step 4. The box is "answer the opposite". Balanced, and q0 reads 1.']},
 limits:'One question in place of two is no practical gain. Useful speedups are known only for a limited set of problems.',
 line:'A quantum algorithm asks one question about all inputs at once and uses interference to extract a single fact about the answers.',
 quiz:[
  {q:'How many times does the quantum circuit run the hidden rule?',options:['Once','Twice','Four times'],right:0,why:'One query. The input qubit is in an even split, so the rule acts on both inputs together.'},
  {q:'What does the final read tell you?',options:['The rule\'s answer for input 0 and for input 1','Whether the two answers are the same or different','Nothing'],right:1,why:'You learn one relationship between the answers and neither answer individually.'},
  {q:'Which statement is accurate?',options:['Quantum computers try every answer and print them all','Quantum algorithms make one global property show up in the final read','Quantum computers are faster at everything'],right:1,why:'You only ever get one read. The skill is arranging for that read to carry the fact you want.'}
 ],
 sources:['ibm'],sourceNote:'Textbook material.',terms:['Interference','Amplitude','Qubit']},

{id:'qc-grover',module:'qc',minutes:18,
 title:'Search',
 idea:'Grover\'s algorithm finds a marked item among N by repeatedly boosting its amplitude, in about the square root of N steps.',
 why:'It is the second of the two famous algorithms, and the reason symmetric encryption needs longer keys and is otherwise safe.',
 sections:[
  {h:'The problem',html:`<p>You have N possibilities and a test that recognizes the right one. With no other structure, an ordinary computer checks them one at a time: about N/2 tries on average.</p>`},
  {h:'Mark, then boost',html:`<p>Lov Grover's method, from 1996, repeats two moves:</p><ol><li><b>Mark.</b> A circuit flips the sign of the right answer's amplitude. The chances do not change, so a read would still be a blind guess.</li><li><b>Boost.</b> A second circuit reflects every amplitude around the average. Because the marked one is negative, it ends up larger and the rest shrink.</li></ol><p>Each round moves more amplitude onto the answer. After about the square root of N rounds, a read gives the answer with high probability.</p>`},
  {h:'How much faster',html:`<p>For a million possibilities, that is about 1,000 rounds in place of 500,000 checks. For a 128-bit key, the work drops from 2 to the power 128 to roughly 2 to the power 64.</p><p>This is a real gain and a modest one. Doubling the key length cancels it, which is why the guidance for symmetric encryption is to use longer keys. It is nothing like the collapse Shor's algorithm causes for public-key methods.</p>`}
 ],
 lab:{preset:'grover',steps:['Two qubits make four possibilities. Step 1 spreads the amplitude evenly: walk to step 1 and see four results at 25%.','Step 2 marks 11. Walk to step 2. The chances are unchanged and the amplitude on 11 is now negative.','Go to the end. 11 comes up 100% of the time, after one round.','Run it with Errors per gate at 5%. The answer still wins, and wrong results now appear. Longer searches need many more rounds, and the errors pile up with each one.']},
 limits:'Each round runs the marking circuit once, so the test itself must be something a quantum computer can run. On today\'s noisy machines only toy sizes work.',
 line:'Grover gives a square-root speedup for search. It halves the effective key length of symmetric encryption, and longer keys answer it.',
 quiz:[
  {q:'What does the marking step change?',options:['The chance of reading the right answer','The sign of the right answer\'s amplitude','The number of qubits'],right:1,why:'Marking is invisible to a read. The boosting step is what converts the sign into a higher chance.'},
  {q:'Roughly how many rounds does Grover need for a million possibilities?',options:['About 1,000','About 500,000','One'],right:0,why:'About the square root of N.'},
  {q:'What is the defense for symmetric encryption?',options:['Abandon it','Use longer keys','Nothing can be done'],right:1,why:'A square-root speedup halves the effective key length. Doubling the key restores the margin.'}
 ],
 sources:['ibm','nist'],sourceNote:'Textbook material.',terms:['Amplitude','Interference','Qubit']},

{id:'qc-shor',module:'qc',minutes:15,
 title:'Why Shor matters',
 idea:'Shor\'s algorithm turns code-breaking into the problem of finding a repeating pattern, which is the one thing interference does extremely well.',
 why:'This algorithm is the entire reason for post-quantum cryptography. It is worth being able to say how it works in three sentences.',
 sections:[
  {h:'What protects a key today',html:`<p>RSA encryption rests on a simple fact: multiplying two large prime numbers is easy, and working backward from the product to the primes is impractically slow for an ordinary computer. Elliptic-curve methods rest on a related hard problem.</p>`},
  {h:'The trick',html:`<p>Mathematicians knew long before quantum computing that factoring can be converted into a different task: take a number, keep multiplying it by itself with wraparound, and find how many steps pass before the results repeat. That count is called the <b>period</b>. Know the period and the factors follow with ordinary arithmetic.</p><p>Finding the period is slow on an ordinary computer because the sequence is astronomically long.</p>`},
  {h:'What the quantum part does',html:`<p>Peter Shor showed in 1994 how to do it:</p><ol><li>Put a register of qubits into an even split over every step number at once.</li><li>Compute the sequence value for all of them together.</li><li>Apply a circuit called the <b>quantum Fourier transform</b>. It makes amplitudes interfere so that only results related to the period survive.</li><li>Read, and work out the period from a few runs.</li></ol><p>It is the same pattern as the last two lessons: spread over all inputs, then use interference to read out one global property. Here the property is the period, and the period breaks the key.</p>`},
  {h:'Why it has not happened',html:`<p>The circuit is long and needs thousands of reliable qubits. Today's qubits are too error-prone to run it at a useful size. Error correction is the missing piece, which is why progress on error correction is the number to watch.</p>`}
 ],
 limits:'Nobody knows when a machine able to run Shor at full scale will exist. Published resource estimates have fallen over the years and vary widely by assumption, so check the date on any figure you see.',
 line:'Shor\'s algorithm finds the hidden repeat that RSA and elliptic-curve security depend on. It needs an error-corrected machine that has not been built.',
 quiz:[
  {q:'What does Shor\'s algorithm find directly?',options:['The private key, by guessing','The period of a repeating sequence','A faster prime-number test'],right:1,why:'The quantum part finds the period. Ordinary arithmetic then gives the factors.'},
  {q:'Which step uses interference?',options:['The quantum Fourier transform','Multiplying two primes','Reading the result twice'],right:0,why:'It makes amplitudes cancel except at values tied to the period.'},
  {q:'Why can today\'s quantum computers not run it at useful size?',options:['The algorithm is secret','It needs thousands of reliable qubits, and current qubits make too many errors','It only works on paper'],right:1,why:'The circuit is long. Without error correction the errors swamp the answer.'}
 ],
 sources:['nist','ir8547'],sourceNote:'The algorithm is textbook material from 1994. The sources cover the response to it.',terms:['Public-key cryptography','Interference','Amplitude','Error correction','PQC']},

{id:'qc-error-correction',module:'qc',minutes:18,
 title:'Noise and error correction',
 idea:'Error correction spreads one qubit of information across several physical qubits so that a single fault can be detected and undone.',
 why:'This is the gap between today\'s machines and useful ones. Nearly every serious hardware announcement is a claim about error correction.',
 sections:[
  {h:'Why qubits fail',html:`<p>A qubit is a delicate physical thing: a tiny circuit near absolute zero, or a single atom held by lasers. Heat, stray fields and imperfect control pulses all disturb it. Every gate has a small chance of going wrong, and a long program has thousands of gates.</p>`},
  {h:'The repetition idea',html:`<p>Ordinary computers protect data by keeping copies and taking a majority vote. You cannot copy a qubit, so quantum error correction does something related: it uses CX gates to spread one qubit's information across three, so the three always agree.</p><p>If one of them is flipped by an error, it now disagrees with the other two. A short circuit compares them, finds the odd one out, and flips it back, without ever reading the protected information itself.</p>`},
  {h:'Logical and physical',html:`<p>The three real qubits are <b>physical qubits</b>. The one protected qubit they carry is a <b>logical qubit</b>.</p><p>The code in the lab handles one kind of error, a flip. Real codes also handle sign errors and need more qubits per logical qubit. In October 2026 Quantinuum reported a code using up to 37 physical qubits per logical qubit, reaching about five errors per million operations, with each step up in code size cutting errors by a factor of 12.</p>`},
  {h:'The threshold',html:`<p>Error correction only helps if the physical qubits are already good enough. Below a certain error rate, called the <b>threshold</b>, adding more qubits makes the logical qubit better. Above it, adding more makes things worse. The big results of the last two years are demonstrations of being below threshold.</p>`}
 ],
 lab:{preset:'repeat',steps:['Step 1 sets q0 to 1. Steps 2 and 3 spread it across all three qubits. Step 4 is a deliberate error on q1. Steps 5 to 7 find and fix it.','Look at the result: the first digit, q0, is 1. The other two digits show which qubit had the error.','Move the error: erase the X in step 4 and put one on q0 there. q0 still ends as 1.','Now put X on two qubits in step 4. q0 ends as 0. The code was outvoted. One error is correctable and two are too many.','Clear step 4, set Errors per gate to 5%, and run 1,024 times. Count how often q0 comes out wrong.']},
 limits:'The lab code is the simplest one there is and protects against flips only. It shows the principle and would be useless on real hardware by itself.',
 line:'A logical qubit is many physical qubits checking each other. The numbers to ask for are physical qubits per logical qubit and the logical error rate.',
 quiz:[
  {q:'How does the three-qubit code detect an error?',options:['By reading the protected value','By comparing the qubits and finding the one that disagrees','By running the program twice'],right:1,why:'The comparison reveals where the error is without revealing the stored information.'},
  {q:'Two of the three qubits are flipped. What happens?',options:['The code still fixes it','The majority is now wrong and the correction fails','The qubits reset'],right:1,why:'This code tolerates one error. Larger codes tolerate more at the cost of more qubits.'},
  {q:'What does "below threshold" mean?',options:['The machine is too cold','Physical error rates are low enough that adding qubits improves the logical qubit','The code has no errors'],right:1,why:'Below threshold, bigger codes give better logical qubits. That is the condition for scaling up.'}
 ],
 sources:['quantinuum','ibm'],terms:['Physical qubit','Logical qubit','Error correction','Fidelity','Threshold']},

{id:'qc-hardware',module:'qc',minutes:12,
 title:'The machines',
 idea:'There are several competing ways to build a qubit, each with a different balance of speed, accuracy and ease of scaling, and no winner yet.',
 why:'Vendors pitch their own approach as the obvious one. Knowing the families lets you place any announcement and ask what it trades away.',
 sections:[
  {h:'Superconducting circuits',html:`<p>Tiny electrical loops on a chip, cooled to a fraction of a degree above absolute zero. Gates are fast. Each qubit talks mainly to its neighbors, and the chips need large refrigerators. Google and IBM build this kind. Google's Willow chip, used for its 2025 Quantum Echoes result, has 105 qubits.</p>`},
  {h:'Trapped ions',html:`<p>Single charged atoms held in place by electric fields and controlled with lasers. Every atom of a kind is identical, accuracy is very high, and any qubit can interact with any other. Gates are slower. Quantinuum builds this kind, and its Helios machine produced the October 2026 error-correction record.</p>`},
  {h:'Neutral atoms',html:`<p>Uncharged atoms held in a grid by focused laser beams. Arrays of hundreds or thousands of atoms are practical, and the atoms can be moved around during a program. Gate accuracy has been catching up.</p>`},
  {h:'Photons',html:`<p>Particles of light travelling through chips and fiber. They work at room temperature and suit networking. Getting two photons to interact reliably is the hard part.</p>`},
  {h:'How to compare them',html:`<ul><li><b>Qubit count.</b> Meaningless without the next two.</li><li><b>Gate fidelity.</b> How often a two-qubit gate works.</li><li><b>Connectivity.</b> Which qubits can interact directly.</li><li><b>Speed.</b> How long a gate takes, which sets how long a program runs.</li><li><b>Logical qubits demonstrated.</b> The measure that matters most from here on.</li></ul>`}
 ],
 limits:'The descriptions are deliberately general and the field moves quickly. The named results come from the companies\' own announcements.',
 line:'Ask what kind of qubit, how accurate the two-qubit gate is, and how many logical qubits they have shown. The raw qubit count comes last.',
 quiz:[
  {q:'Which approach uses single charged atoms held by electric fields?',options:['Superconducting circuits','Trapped ions','Photons'],right:1,why:'Trapped-ion machines trade slower gates for high accuracy and full connectivity.'},
  {q:'Why is qubit count alone a poor measure?',options:['It ignores accuracy and connectivity','Counts are always secret','Larger counts are always worse'],right:0,why:'A thousand error-prone qubits can do less than a few dozen accurate ones.'},
  {q:'What is the main challenge for photon-based machines?',options:['Cooling','Getting two photons to interact reliably','Finding photons'],right:1,why:'Light is easy to move and hard to make interact, and two-qubit gates need interaction.'}
 ],
 sources:['quantinuum','echoes'],sourceNote:'The four families are standard background. The two named results are from the sources below.',terms:['Qubit','Fidelity','Logical qubit','Physical qubit']},

{id:'qc-real-hardware',module:'qc',minutes:15,
 title:'Run it on a real machine',
 idea:'Anyone can run a small circuit on a real quantum computer over the internet for free, and comparing its counts with the simulator shows what noise looks like.',
 why:'Having sent a circuit to real hardware and read the result changes how you hear every claim about the field. It takes an account and a few lines of pasted code.',
 sections:[
  {h:'What is on offer',html:`<p>IBM runs quantum computers that anyone can use through the cloud. Its documentation lists five plans. The free one, the <b>Open Plan</b>, gives up to 10 minutes of machine time in each rolling 28-day window. That is plenty: a small circuit with a thousand shots takes seconds.</p><p>The paid plans are Pay-As-You-Go, Flex (machine time bought in advance), Premium (an enterprise subscription), and On-Prem (a dedicated machine at your own site).</p>`},
  {h:'How a job works',html:`<ol><li>You describe the circuit in code. IBM's library for this is <b>Qiskit</b>, written in Python.</li><li>The service rewrites your circuit into the gates that particular chip supports. This is called <b>transpiling</b>.</li><li>Your job waits in a queue.</li><li>The machine runs your shots and returns the counts.</li></ol>`},
  {h:'From this app to the machine',html:`<p>On the Quantum computer page, open "Take this circuit to real hardware". It gives the Qiskit code for whatever circuit you have built. IBM's platform has a guided setup for running Qiskit code, and the code from here drops into it.</p><p>One difference to expect: Qiskit prints each result with qubit 0 as the last digit, the reverse of this app.</p>`},
  {h:'What you will see',html:`<p>Run a Bell pair. The simulator gives only 00 and 11. The real machine gives mostly 00 and 11, with a few percent of 01 and 10. Those stray results are the hardware's errors, visible in your own data.</p><p>You can preview this here by setting Errors per gate to 1% or 5% before running.</p>`}
 ],
 lab:{preset:'bell',steps:['Run the Bell pair 1,024 times with errors at 0%. Only 00 and 11 appear.','Set Errors per gate to 1% and run again. Note how many 01 and 10 results appear.','Set it to 5% and run again.','Open "Take this circuit to real hardware" and copy the code. That is the job you would submit.']},
 limits:'Plan terms change. The figures here are from IBM\'s plans page as read on the date below. Queues on free machines can be long.',
 line:'I have run circuits on a real quantum computer. The free tier gives 10 minutes a month, and a Bell pair comes back a few percent wrong.',
 quiz:[
  {q:'What does IBM\'s free Open Plan include?',options:['Unlimited time','Up to 10 minutes of machine time per rolling 28-day window','One job per year'],right:1,why:'Ten minutes is enough for many small circuits, since each takes seconds.'},
  {q:'What is transpiling?',options:['Translating results into English','Rewriting a circuit into the gates a particular chip supports','Deleting a job'],right:1,why:'Each chip has its own native gates and wiring. The service converts your circuit to fit.'},
  {q:'A Bell pair on real hardware returns a few 01 and 10 results. Why?',options:['The circuit is wrong','Hardware errors','Entanglement failed completely'],right:1,why:'Ideal results are 00 and 11 only. The strays are noise from imperfect gates and reads.'}
 ],
 sources:['ibmplans'],terms:['Shot','Qubit','Fidelity']},
// ───────────────────────── Advanced agents (December 2026 sources)
{id:'adv-setup-over-prompts',module:'adv',minutes:14,
 title:'From prompts to setup',
 idea:'As agents run for hours without supervision, the jobs a person used to do by watching, such as approving and refusing, have to be built into the setup.',
 why:'Most advice about agents is still about how to word the instructions. The guidance from the people who build these tools has moved on, and a client\'s setup is usually a year behind it.',
 sections:[
  {h:'Five jobs a person used to do',html:`<p>Anthropic's Claude Code team published a rethink of its own best practices in December 2026. Its starting point: when someone sat and watched an agent work, that person was doing five jobs. Steering it, approving actions, refusing bad ones, checking the result, and starting the next task. An agent that runs for hours has nobody watching, so each job has to go somewhere else.</p>`},
  {h:'Where each job goes now',html:`<ul><li><b>Steering.</b> Old: a long instructions file full of capitalized warnings. New: keep only what the agent cannot learn from the work itself, explain the reasons, and move hard rules out of the text into enforced rules and automatic checks.</li><li><b>Approving.</b> Old: click yes on every action, or switch approvals off entirely. New: an automatic mode in which a classifier decides which actions are safe to run and which to stop.</li><li><b>Refusing.</b> Old: a person saying no. New: <b>deny rules</b>, fixed rules that run before anything else, plus a sandbox that limits what a command can reach.</li><li><b>Checking.</b> Old: asking the agent to double-check. New: acceptance tests written before the work starts, an automatic check that sends the agent back if it stops early, and a second agent with a fresh context reviewing the result.</li><li><b>Starting.</b> Old: a person juggling many sessions. New: one coordinating session that starts the others.</li></ul>`},
  {h:'Where it runs',html:`<p>The same post recommends moving long jobs off the laptop and into cloud sessions: a fresh copy of the project, limited network access, and secrets supplied from outside the session so the agent never holds them.</p>`},
  {h:'What stays imperfect',html:`<p>The post is direct about limits. The sandbox reduces what can go wrong and is described as not a security boundary. Automatic approval lowers risk without removing it. Cloud sessions do not load the project's local deny rules, so the automatic checks at the end have to catch what they miss.</p>`}
 ],
 numbers:{rows:[['People who caught a planted dangerous command, in a test of 1,053 users','About 14%'],['The same commands blocked by automatic mode','89%'],['Review rounds one change went through overnight','More than 50']],note:'Anthropic\'s own figures about its own product.',src:'ccbest'},
 example:'A finance team has an agent that reconciles accounts overnight. Prompt-era setup: a two-page instruction file ending in "NEVER post without approval". Setup-era version: the posting tool is behind a fixed rule that requires a named approver, the agent runs in a session with read-only bank access, and a morning check compares its output against the ledger before anyone sees it.',
 limits:'The post is about one coding product. The five jobs carry over to any agent. The specific features do not.',
 line:'Stop asking how to word the instructions. Ask who steers, approves, refuses and checks when nobody is watching, and where each of those is built in.',
 quiz:[
  {q:'Which is NOT one of the five jobs a watching person used to do?',options:['Approving actions','Checking the result','Training the model'],right:2,why:'The five are steering, approving, refusing, checking and starting the next task.'},
  {q:'Where should a rule that must never be broken live?',options:['In capital letters in the instructions','In an enforced deny rule or automatic check','In the agent\'s memory'],right:1,why:'Text is advice. A deny rule runs every time, before anything else.'},
  {q:'In Anthropic\'s test, roughly what share of people caught a planted dangerous command?',options:['About 14%','About 60%','About 95%'],right:0,why:'People approving by hand caught few. The automatic mode blocked 89%.'}
 ],
 sources:['ccbest'],terms:['Harness','Deterministic check','Sandbox','System prompt']},

{id:'adv-long-running',module:'adv',minutes:12,
 title:'Agents that run for hours',
 idea:'The newest models are built to stay on one task for hours or a full day and to operate a computer directly, which changes what you can hand over and what you have to check.',
 why:'In December 2026 both capabilities shipped in mainstream products within a week of each other. Clients are asking what is now safe to delegate.',
 sections:[
  {h:'Persistent work',html:`<p>OpenAI's GPT-6.3 Astra, announced in December 2026, added what it calls <b>persistent mode</b>: the model can spend far longer on a single request, potentially hours or more than a day. OpenAI reports that on a set of open math research problems, giving the model up to 24 hours per problem raised its score from 67.3% to 78.5%.</p><p>The same announcement says the model takes audio and video directly, and tracks details across long projects and across apps.</p>`},
  {h:'Operating a computer',html:`<p>A <b>computer-use agent</b> works the way a person does: it looks at the screen, moves the pointer, clicks and types. No connector is needed, so it can use any application.</p><p>OpenAI's Skydive, released on December 14, 2026, puts this in the ChatGPT desktop app for macOS. You give instructions by typing or by voice and can redirect it while it works.</p>`},
  {h:'What changes for you',html:`<ul><li><b>The unit of work gets bigger.</b> You hand over a project with a definition of done, where before you handed over a step.</li><li><b>Checking moves to the end.</b> You cannot watch a 12-hour run. You need a test that tells you whether the result is right.</li><li><b>Reach gets wider.</b> A connector limits an agent to what that connector exposes. Screen control reaches everything you can reach, including things you would never have built a connector for.</li><li><b>Cost becomes time-based.</b> A long run on a top model is a real bill. GPT-6.3 Astra is listed at $8 per million input tokens and $40 per million output.</li></ul>`}
 ],
 numbers:{rows:[['Open math problems, maximum effort','67.3%'],['Same problems, persistent mode with up to 24 hours each','78.5%'],['Agentic coding benchmark (Terminal-Bench 4.1)','67.3%'],['Price per million tokens','$8 input, $40 output']],note:'All vendor-reported by OpenAI. The announcement page shows no exact date; OpenAI\'s news index lists it under December 11, 2026.',src:'astra63'},
 example:'An operations lead wants a quarterly vendor review assembled from six systems, two of which have no connector. A long-running agent with screen control can do it overnight. The preparation is the work: a written definition of what the finished review contains, read-only logins where possible, and a checklist to verify the numbers in the morning.',
 limits:'Longer runs give errors more room to compound. An agent with screen control acts with your permissions, so anything you can delete, it can delete.',
 line:'Agents now run for a day and drive a screen. Hand over a project with a clear finish line, and put your effort into the check at the end.',
 quiz:[
  {q:'What is a computer-use agent?',options:['An agent that works through the screen, pointer and keyboard','An agent that only reads files','A faster chip'],right:0,why:'It operates applications the way a person does, so it needs no connector.'},
  {q:'You cannot watch a 12-hour run. Where does your checking go?',options:['Nowhere','To a test of the finished result','To the first five minutes'],right:1,why:'Long unattended work needs a definition of done and a way to verify it.'},
  {q:'Why is screen control a wider risk than a connector?',options:['It is slower','It reaches everything you can reach, not a limited set of actions','It costs less'],right:1,why:'A connector exposes chosen actions. Screen control inherits all of your access.'}
 ],
 sources:['astra63','skydive','ccbest'],terms:['Agent','Tool','Harness']},

{id:'adv-testing-a-new-model',module:'adv',minutes:14,
 title:'Testing a new model',
 idea:'When a new model arrives, test it on your own work at every effort setting, measure cost and consistency as well as accuracy, and check that the test itself is still sound.',
 why:'A new flagship model lands every few weeks. "Should we switch?" is now a recurring operating decision, and vendor benchmarks do not answer it.',
 sections:[
  {h:'Build the test from real work',html:`<p>Anthropic gathered practices from six teams in December 2026: a trading firm, a finance AI company, a consultancy, a hedge fund, a coding-agent company and a content platform.</p><p>The first practice is to test on tasks from your own business. One team, Rogo, built a finance benchmark of 928 open-ended tasks with 15,656 grading criteria, written by 52 finance professionals. You do not need that scale. You need tasks that look like your Tuesday.</p>`},
  {h:'Re-test every effort setting',html:`<p>Each new model shifts where the best setting is. The trading firm Optiver found the newer model at medium effort scored slightly higher than the older model at its highest setting, using 53% fewer output tokens. The coding company Factory made medium its default for the same reason.</p><p>The habit to drop: assuming last quarter's settings still apply.</p>`},
  {h:'Score more than pass or fail',html:`<p>Accuracy alone hides a lot. One team tracks tokens, cost, time, and <b>consistency</b>, meaning whether repeated runs of the same task give the same result. Another counts two kinds of error separately: problems the model missed, and false alarms it raised.</p>`},
  {h:'Check the test',html:`<p>Tests go stale. One team retires any task that every model now passes, since it no longer tells models apart. Another found a newer model catching a flaw in the test itself that no earlier model had noticed.</p>`},
  {h:'Cheap is not always cheaper',html:`<p>Lower effort often works. The consultancy's caution is that a cheap answer that has to be rerun or fixed can cost more in the end. Measure the cost of getting to a correct result.</p>`}
 ],
 numbers:{rows:[['Newer model, medium effort (Optiver)','75.7%'],['Older model, highest effort (Optiver)','75.0%'],['Output tokens saved by the newer model at medium','53%'],['Known bugs caught: newer model at lowest effort against older at high (Deloitte)','72% against 56%']],note:'Reported by Anthropic about its own models, from customers it selected.',src:'modeleval'},
 example:'A support team keeps 60 real tickets with agreed correct answers. When a new model ships, they run all 60 at three effort settings, three times each. They record accuracy, cost per ticket, and how often the three runs agree. The decision takes an afternoon and rests on their own tickets.',
 limits:'These are one vendor\'s customers describing that vendor\'s models. The method applies to any model. The scores do not transfer.',
 line:'We don\'t switch models on a press release. We rerun our own tasks at every setting and compare cost per correct answer.',
 quiz:[
  {q:'What should a model test be built from?',options:['Public benchmark questions','Tasks from your own work','Whatever the vendor suggests'],right:1,why:'Your decision is about your work. Public benchmarks measure something else.'},
  {q:'A new model arrives. What do you do with last quarter\'s effort settings?',options:['Keep them','Re-test every setting','Set everything to maximum'],right:1,why:'Teams found the newer model at medium matched the older one at its highest, at much lower cost.'},
  {q:'Every model now passes one of your test tasks. What should happen to it?',options:['Keep it forever','Retire or replace it','Count it double'],right:1,why:'A task everything passes no longer separates good from bad.'}
 ],
 sources:['modeleval'],terms:['Eval','Reasoning effort','Token','Model']},

{id:'adv-grade-the-outcome',module:'adv',minutes:13,
 title:'Grade the outcome',
 idea:'For an agent that takes actions, test what it actually left behind, such as the file, the record or the booking, and treat what it says it did as unverified.',
 why:'An agent can report success while the work is wrong. Most agent failures that reach customers are of this kind, and most test setups still read the reply.',
 sections:[
  {h:'Replies are claims',html:`<p>A chat model is graded on its answer. An agent that edits files, updates records or runs commands produces two things: a reply, and a changed world. Google's developer team put the point plainly in December 2026: an agent can say everything checked out while the saved file is wrong, and a log full of successful commands does not prove the result.</p>`},
  {h:'How a task is packaged',html:`<p>Their post uses an open-source framework called Harbor, which defines each test task as four parts. The names are technical. The idea is general:</p><ul><li><b>The instruction.</b> What the agent is asked to do.</li><li><b>The environment.</b> The starting files, tools and skills, in a sealed container.</li><li><b>The limits.</b> How long it may run and what resources it gets.</li><li><b>The check.</b> A script that runs after the agent stops and inspects what is actually there.</li></ul>`},
  {h:'Two graders',html:`<p>The recommended pairing:</p><ul><li>An <b>outcome check</b>: code that verifies the end state. Is the total in the report correct? Was the right row updated?</li><li>A <b>trajectory judge</b>: a model that reviews the path the agent took. Did it follow the policy? Did it do anything it should not have?</li></ul><p>The first tells you whether the job got done. The second tells you whether it got done acceptably.</p>`},
  {h:'What a skill is worth',html:`<p>The post includes a measurement. On six expense-audit tasks that depend on company rules, agents without the relevant skill failed all six every time. With the skill they passed all six. Without it, most runs hit the time limit hunting for the rules, and used at least 30 times more input tokens.</p>`}
 ],
 numbers:{rows:[['Tasks passed without the policy skill','0 of 6'],['Tasks passed with it','6 of 6'],['Runs without the skill that hit the 600-second limit','30 of 36'],['Extra input tokens without the skill','At least 30 times']],note:'Google\'s own experiment: six tasks, two models, three runs each. Small, and useful as an illustration.',src:'harbor'},
 example:'A booking agent replies, "Done, your meeting is moved to Thursday." The outcome check opens the calendar and looks. The trajectory judge reads the steps and confirms it did not cancel the original before the new slot was confirmed.',
 limits:'An outcome check only covers what you thought to inspect. It needs a test environment that can be reset, which takes work to set up.',
 line:'Don\'t grade what the agent says it did. Open the file and look.',
 quiz:[
  {q:'An agent replies "all checks passed". What have you learned?',options:['That the work is correct','What the agent claims, which still needs verifying','Nothing at all'],right:1,why:'The reply is a claim. The end state is the evidence.'},
  {q:'What does an outcome check look at?',options:['The agent\'s tone','The actual end state, such as the saved file','The model\'s name'],right:1,why:'Code inspects what was left behind after the agent stopped.'},
  {q:'What is the trajectory judge for?',options:['Speeding the agent up','Reviewing whether the path it took was acceptable','Choosing the model'],right:1,why:'A correct result reached by breaking policy is still a failure.'}
 ],
 sources:['harbor'],terms:['Eval','Sandbox','Skill','Trace','Deterministic check']},

{id:'adv-agents-calling-agents',module:'adv',minutes:12,
 title:'Agents calling agents',
 idea:'A2A is an open standard that lets one agent or application send work to another agent, and the hard part is deciding who is allowed to call whom.',
 why:'Companies are starting to expose their agents to partners and to each other\'s software. The permission questions are the same ones as any integration, and they are easy to skip.',
 sections:[
  {h:'Two standards, two jobs',html:`<p><b>MCP</b> connects an agent to tools and data. <b>A2A</b>, the Agent2Agent protocol, connects an agent or an application to another agent. With MCP you call a function. With A2A you hand a task to something that will work out the steps itself.</p><p>Google's December 2026 guide shows the practical version: an outside application sending messages to an agent that lives inside a company's Gemini Enterprise setup, over ordinary secure web requests.</p>`},
  {h:'The agent card',html:`<p>An agent advertises itself with an <b>agent card</b>: its name, a description, and what kinds of input and output it handles. A calling system reads the card to learn what the agent is for. In Google's setup only administrators and the agent's owner can fetch the card.</p>`},
  {h:'Who may call',html:`<p>This is the substance of the guide. The caller signs in with real credentials and needs a specific role. An agent that is not shared across the whole organization must be shared with each caller individually.</p><p>The warning worth remembering: do not give callers an administrator or editor role to make things work. Those roles bypass the per-agent sharing rules, so every agent becomes callable.</p>`},
  {h:'What does not carry across',html:`<p>A simple message call cannot pause mid-task to ask the user a question, wait for a confirmation, or complete a sign-in. Those cases come back as a task to be continued. An approval step that works in the chat window may not exist when the same agent is called by another system.</p>`}
 ],
 example:'A logistics firm lets a customer\'s procurement agent query its shipment-status agent. The intake questions: which identity does the customer\'s agent sign in with, which single agent can that identity call, what can that agent read, and what happens to the "confirm before changing a delivery" step when no person is in the loop.',
 limits:'The guide describes one vendor\'s implementation of the standard, at a specific version. The page itself does not compare A2A with MCP. That comparison is general background.',
 line:'MCP gives an agent tools. A2A lets agents hand work to each other. Before connecting two, write down who may call whom and what happens to approvals.',
 quiz:[
  {q:'What is A2A for?',options:['Connecting an agent to a database','Letting an agent or application send work to another agent','Compressing prompts'],right:1,why:'MCP is agent-to-tool. A2A is agent-to-agent.'},
  {q:'A call fails on permissions. What is the wrong fix?',options:['Sharing the specific agent with the caller','Giving the caller an administrator role','Checking the caller\'s identity'],right:1,why:'Admin and editor roles bypass per-agent sharing and expose every agent.'},
  {q:'An agent normally asks the user to confirm before acting. Another system calls it directly. What should you check?',options:['The font','Whether that confirmation step still happens','The time zone'],right:1,why:'A simple message call cannot pause for user input. The safeguard may be gone.'}
 ],
 sources:['a2a','mcp'],terms:['MCP','Agent','Tool']},

{id:'adv-when-teams-help',module:'adv',minutes:13,
 title:'When several agents help',
 idea:'Letting agents talk to each other helps when each holds different information, and helps little when all of them see the same thing.',
 why:'"One loop first" says to default to a single agent. This is the evidence for when to depart from that, with numbers.',
 sections:[
  {h:'The experiment',html:`<p>Hugging Face published a study in December 2026 comparing three ways to spend the same budget:</p><ul><li><b>Solo.</b> One agent gets the whole budget.</li><li><b>Independent vote.</b> Four agents work separately and the most common answer wins.</li><li><b>Communicating team.</b> Four agents post what they know to a shared message board, then vote.</li></ul>`},
  {h:'When talking won',html:`<p>When the facts needed were split across the agents, so that no one agent held enough to answer, the team that shared notes clearly beat the independent vote. On one set of 60 questions it got 10 more right.</p><p>How they shared mattered a great deal. On a benchmark of hidden-information tasks, a plain shared board scored 36.9%, worse than voting. A protocol in which agents forwarded specific facts to each other scored 95.9%.</p>`},
  {h:'When talking did nothing',html:`<p>When every agent saw the same information, debate, shared boards and coordinators did no better than simply voting. On a math benchmark, a single agent and an eight-agent organization reached the same score, 96.7%. The organization finished in about 10 minutes against about 32 for the single agent working through the problems in sequence.</p>`},
  {h:'The rule',html:`<p>Three questions before building a team of agents:</p><ol><li>Does each agent have access to something the others lack? If not, you are paying for conversation.</li><li>Is the gain speed or quality? Parallel agents can be faster without being better.</li><li>What is the comparison? A team should be measured against the same number of agents working independently, since that is the cheaper way to get parallel speed.</li></ol>`}
 ],
 numbers:{rows:[['Split information: team with message board against independent vote','10 more correct of 60'],['Hidden-information tasks, plain shared board','36.9%'],['Same tasks, agents forwarding specific facts','95.9%'],['Math benchmark, single agent and eight-agent organization','96.7% each'],['Time taken','About 32 minutes solo, about 10 for the organization']],note:'Hugging Face\'s study, partly on small open models. The math result is cited from another lab\'s report.',src:'swarms'},
 example:'A due-diligence task needs facts from legal, finance and engineering files, each behind separate access. Three agents, one per source, sharing specific findings, fits the evidence. A team of five agents all reading the same contract does not.',
 limits:'The study uses puzzle-style tasks. Real work is messier, and the cost of coordination tends to be higher than in a benchmark.',
 line:'Multiple agents earn their cost when the knowledge is split between them. If they all see the same thing, use one, or run several independently and vote.',
 quiz:[
  {q:'When did agents sharing notes clearly beat independent voting?',options:['When every agent saw the same information','When the needed facts were split across agents','Never'],right:1,why:'Communication pays when no single agent holds enough to answer.'},
  {q:'A plain shared board scored 36.9% and a fact-forwarding protocol scored 95.9%. What does that show?',options:['How agents communicate matters as much as whether they do','Boards always fail','Voting is useless'],right:0,why:'An unstructured board was worse than not talking. A specific protocol was far better.'},
  {q:'What should a multi-agent setup be compared against?',options:['Nothing','The same number of agents working independently','A person with a spreadsheet'],right:1,why:'Independent parallel runs are the cheap alternative. A team has to beat that to justify coordination.'}
 ],
 sources:['swarms','fold'],terms:['Agent','Subagent','Context window']},
{id:'adv-context-engineering',module:'adv',minutes:14,
 title:'Context engineering',
 idea:'Context engineering is deciding what goes into the model\'s limited window at each step, because quality falls as the window fills.',
 why:'Most "the agent got dumber as the job went on" complaints are context problems. This is the skill that replaced prompt writing as the main lever on agent quality.',
 sections:[
  {h:'From prompt to context',html:`<p>Prompt engineering is about wording the instructions. <b>Context engineering</b> is the wider job: choosing everything the model sees at each step. That includes the instructions, the tool descriptions, documents fetched along the way, and the history of the conversation so far.</p><p>Anthropic's engineering team set the term out in September 2025 and described it as the natural next step after prompt engineering, since an agent working over many turns needs its whole context managed.</p>`},
  {h:'Context rot',html:`<p>The reason it matters is <b>context rot</b>: as the number of tokens in the window grows, the model gets worse at recalling what is in there. Anthropic reports this across all models, with some degrading more gently than others.</p><p>So the window is a budget. Every extra document, every long tool result and every stale turn of conversation costs accuracy on everything else.</p>`},
  {h:'Four ways to manage it',html:`<ul><li><b>Compaction.</b> When the window is nearly full, summarize the conversation and start a fresh window from the summary.</li><li><b>Structured notes.</b> The agent writes notes to a file outside the window and reads them back when needed.</li><li><b>Sub-agents.</b> A helper explores in its own clean window, possibly using tens of thousands of tokens, and hands back a short summary, often 1,000 to 2,000 tokens.</li><li><b>Just-in-time retrieval.</b> Keep light pointers, such as file names, in the window and load the contents only at the moment they are needed.</li></ul>`},
  {h:'What the later guidance added',html:`<p>The 2026 guidance builds on this. OpenAI's September 2026 advice on skills makes the same point from another side: every skill an agent reads uses context and brings compaction closer, so the top of a skill should be a short router to the detail. Its harness case study found a single huge instructions file failed because it ate the window. Anthropic's October 2026 guide puts the practical ceiling for tool definitions at roughly 30 to 50 before tool choice degrades.</p>`}
 ],
 example:'A research agent reads forty reports and gets vaguer with each one. The fix has three parts. It writes a one-paragraph note per report to a file. It keeps only the list of file names in its window. When it drafts the summary, it loads the notes, and the forty full reports stay out.',
 limits:'Compaction loses detail, and a bad summary early on can mislead the rest of the job. The main source here is from September 2025, which is over a year old. The idea has held and the product specifics around it have moved.',
 line:'The window is a budget. Ask what is in the agent\'s context at step 50 and why each thing is there.',
 quiz:[
  {q:'What is context rot?',options:['Old files on a disk','The model recalling less accurately as its window fills','A billing error'],right:1,why:'More tokens in the window means worse recall of any one of them.'},
  {q:'What does compaction do?',options:['Deletes the agent','Summarizes the conversation and continues in a fresh window','Adds more tools'],right:1,why:'It trades detail for room to keep working.'},
  {q:'An agent must consult forty long documents. Which approach protects its context?',options:['Paste all forty in at the start','Keep pointers and load each one only when needed','Use a larger font'],right:1,why:'Just-in-time retrieval keeps the window small and loads content at the moment of use.'}
 ],
 sources:['ctxeng','astra','harness','fold'],terms:['Context window','Token','Compaction','Subagent','Skill']},

{id:'adv-agent-memory',module:'adv',minutes:12,
 title:'Agent memory',
 idea:'Memory is whatever an agent keeps between tasks, and the useful questions are what kind it is, where it is stored, and who can change it.',
 why:'Every assistant product now advertises memory. The word covers several different things with different risks, and clients need to know which one they are buying.',
 sections:[
  {h:'Memory and context are different',html:`<p>The <b>context window</b> is what the model can see right now. It is wiped when the task ends. <b>Memory</b> is what survives: something stored outside the window and brought back later.</p>`},
  {h:'Three kinds, by purpose',html:`<p>A widely cited academic survey from December 2025 sorts agent memory by what it is for:</p><ul><li><b>Factual memory.</b> What the agent knows about the world and about you. "The client's fiscal year ends in March."</li><li><b>Experiential memory.</b> What it learned from doing things. "Last time this report failed because the export was in the wrong format."</li><li><b>Working memory.</b> What it is holding for the task in hand.</li></ul>`},
  {h:'Three places it can live',html:`<p>The same survey sorts memory by form:</p><ul><li><b>As text.</b> Notes or records in a file or database, read back into the window. You can open it, read it and edit it.</li><li><b>In the model's weights.</b> Learned into the model itself by further training. You cannot read it or easily remove it.</li><li><b>In hidden internal state.</b> Kept in the model's internal representations. Also not inspectable.</li></ul><p>Almost every product on the market today uses the first kind. That is good news for control: text memory can be audited.</p>`},
  {h:'Questions to ask of any memory feature',html:`<ul><li>Can I see what it has stored?</li><li>Can I correct or delete an entry?</li><li>What decides what gets saved?</li><li>Can something the agent reads, such as an email, write itself into memory? A 2026 survey of retrieval agents names this risk <b>memory poisoning</b>: bad content saved once keeps resurfacing.</li><li>Is memory shared across users or kept per person?</li></ul>`}
 ],
 example:'An assistant "remembers" that a supplier\'s bank details changed, because a fraudulent email said so three weeks ago. Nobody reviewed the memory. The next payment run uses the new details. The control that would have caught it: bank details are never written to memory from email content, and memory entries are visible to the finance lead.',
 limits:'The survey is academic and was submitted in December 2025, which makes it just over a year old. The categories are stable. Product behavior is not covered by it and varies a great deal.',
 line:'Ask what the agent remembers, where that is stored, and who can read and correct it. If nobody can inspect it, treat it as a risk.',
 quiz:[
  {q:'How does memory differ from the context window?',options:['Memory survives after the task ends','They are the same','Memory is always larger'],right:0,why:'The window is wiped at the end of a task. Memory is stored outside it and brought back.'},
  {q:'Which form of memory can you open and edit?',options:['Memory in the model\'s weights','Memory stored as text','Hidden internal state'],right:1,why:'Text memory is a file or database record. The other two are not inspectable.'},
  {q:'What is memory poisoning?',options:['A full disk','Bad content saved to memory that keeps resurfacing','Forgetting a password'],right:1,why:'Once a false entry is stored, the agent keeps acting on it until someone removes it.'}
 ],
 sources:['memsurvey','sok'],terms:['Context window','Agent','Prompt injection']},

{id:'adv-graphrag',module:'adv',minutes:12,
 title:'GraphRAG',
 idea:'GraphRAG builds a map of the people, things and relationships in a document collection first, so it can answer questions about the whole collection that passage search cannot.',
 why:'"What are the main themes across all our client feedback?" is the kind of question executives ask and ordinary document search fails. This is the method built for it, and it costs more.',
 sections:[
  {h:'What passage search misses',html:`<p>Standard retrieval finds the few passages closest in meaning to the question. That works for "what does the contract say about termination?" It fails in two cases Microsoft Research names: when the answer requires connecting facts that sit in different documents, and when the question is about the collection as a whole.</p>`},
  {h:'How the map is built',html:`<p>Microsoft's GraphRAG does its work before any question is asked:</p><ol><li>Split the documents into units of text.</li><li>Have a model read each unit and pull out the <b>entities</b> (people, companies, products, places), the <b>relationships</b> between them, and key claims.</li><li>Link all of that into a <b>graph</b>: a network of things and the connections between them.</li><li>Group the graph into clusters of closely related things, called communities, at several levels of detail.</li><li>Write a summary of each community.</li></ol>`},
  {h:'Two kinds of question',html:`<ul><li><b>Global search</b> answers questions about the whole collection by drawing on the community summaries. "What themes come up most?"</li><li><b>Local search</b> answers questions about a specific thing by looking at it and its neighbors in the graph. "Which suppliers are connected to this delayed project?"</li></ul><p>Plain passage search is still included as a mode. GraphRAG adds to it.</p>`},
  {h:'The cost',html:`<p>Building the map means a model reads every document in advance, which is slower and more expensive than computing embeddings. The map also has to be rebuilt or updated as documents change. Microsoft's own documentation says the default settings may not give the best results and recommends tuning.</p><p>The test for whether it is worth it: do your users ask about connections and themes, or do they look things up?</p>`}
 ],
 example:'A firm has 3,000 client interview transcripts. "What did Acme say about pricing?" is a lookup, and ordinary search handles it. "What are the five most common reasons clients leave, and which account managers are linked to them?" needs themes and connections. That second question is the case for a graph.',
 limits:'This describes one implementation, from its documentation, which carries a 2025 copyright and no version or cost figures. Other graph approaches exist. Run both methods on the same set of real questions before committing.',
 line:'Ordinary retrieval finds passages. GraphRAG answers questions about the whole collection and the links inside it, at a higher build cost.',
 quiz:[
  {q:'Which question suits GraphRAG over ordinary passage search?',options:['What is the termination clause in this contract?','What themes recur across all 3,000 interviews?','What is the client\'s phone number?'],right:1,why:'Whole-collection questions are what community summaries are for.'},
  {q:'What is an entity in this context?',options:['A person, company, product or place pulled from the text','A type of database lock','A billing unit'],right:0,why:'Entities and the relationships between them form the graph.'},
  {q:'What is the main added cost of GraphRAG?',options:['It needs quantum hardware','A model must read every document in advance to build the map','It cannot use text'],right:1,why:'The indexing step is the expense, and it repeats as documents change.'}
 ],
 sources:['graphrag','llama','sok'],terms:['RAG','Embedding','Vector search']},

{id:'adv-where-agents-run',module:'adv',minutes:12,
 title:'Where agents run',
 idea:'Choosing between a vendor\'s hosted agent service and running agents yourself comes down to who operates the machinery, where the data sits, and who holds the keys.',
 why:'"Should we run this on their platform or ours?" comes up in every serious agent project. The answer is rarely technical. It is about data, control and staffing.',
 sections:[
  {h:'Three places',html:`<ul><li><b>On a laptop.</b> Fine for trying things. It stops when the lid closes, and it has access to everything on that machine.</li><li><b>Hosted by the model vendor.</b> The vendor runs the loop, the sandboxes and the session records. You supply the instructions, tools and credentials.</li><li><b>In your own cloud.</b> You run all of it and call the model as a service.</li></ul>`},
  {h:'What hosting gives you',html:`<p>Anthropic's account of building its hosted service describes the benefits in plain terms: a failed sandbox is replaced and the job continues, a crashed harness restarts from the session log, and credentials stay in a vault the agent's code cannot reach. Its December 2026 guidance for its coding product recommends cloud sessions for long jobs for the same reasons: a fresh copy of the project, limited network access, and secrets supplied from outside.</p><p>You get that without staffing a team to build and maintain it.</p>`},
  {h:'What self-running gives you',html:`<p>Control over where data is processed and stored, the ability to connect to systems that are not reachable from outside your network, and freedom to switch models. The cost is that reliability, security and upgrades are now your team's job.</p>`},
  {h:'The data question is no longer all-or-nothing',html:`<p>Two December 2026 developments blur the line. Anthropic began offering <b>zero data retention</b> for eligible customers in public beta, where neither it nor the cloud provider keeps a copy of inputs and outputs, and the data sits in storage the customer controls. Mistral began hosting other labs' models on European infrastructure with EU endpoints.</p><p>So a hosted service can now meet requirements that used to force self-hosting. The questions to ask are specific: is anything retained, where is it processed, and who can review flagged content.</p>`}
 ],
 example:'A health-data company wants an agent to triage support tickets. Requirements: data stays in region, nothing retained by the vendor, no engineers to spare. A hosted service with zero data retention and a regional endpoint can meet all three. Two years ago the same requirements would have meant building it in-house.',
 limits:'The zero-retention offer is in public beta, has eligibility rules, and adds automated safety monitoring that creates cases for review. Read the terms for your own situation. The hosting details describe one vendor\'s service.',
 line:'Hosted or self-run is a question about who operates it, where the data sits and who holds the credentials. Get those three answers in writing.',
 quiz:[
  {q:'What does a vendor-hosted agent service take off your hands?',options:['Writing the instructions','Running and repairing the loop, sandboxes and session records','Choosing your customers'],right:1,why:'The vendor operates the machinery. You still supply instructions, tools and credentials.'},
  {q:'What does zero data retention mean in Anthropic\'s December 2026 offer?',options:['Data is deleted after a year','Neither Anthropic nor the cloud provider keeps a copy of inputs and outputs','The model forgets how to work'],right:1,why:'The data sits in storage the customer or the offering company controls.'},
  {q:'Which is a reason to run agents in your own cloud?',options:['You need to reach systems not accessible from outside your network','You want less work','You dislike sandboxes'],right:0,why:'Private network access and data control are the usual reasons. The trade is more operational work.'}
 ],
 sources:['managed','ccbest','zdr','mistral'],terms:['Harness','Sandbox','Session','Zero data retention']},

{id:'in-transformer',module:'models',minutes:18,
 title:`What a transformer computes`,
 idea:`A language model turns text into tokens, tokens into vectors, mixes those vectors through a stack of attention layers, and ends with a probability for every possible next token.`,
 why:`Context limits, cost per token, caching, sampling settings and interpretability all follow from this one pipeline. Knowing it lets you predict how a model will behave before you test it.`,
 sections:[
  {h:`Text becomes tokens, tokens become vectors`,html:`<p>A model never sees letters. A <b>tokenizer</b> cuts the text into tokens, pieces that are often a word or part of a word, and replaces each with an ID number from a fixed vocabulary.</p><p>Each ID is then looked up in a table that gives it a long list of numbers, a <b>vector</b>. Tokens with related meanings get vectors that sit near each other. Position information is added so the model knows the order. From here on the model works only on these vectors.</p>`},
  {h:`Attention: every token reads the others`,html:`<p><b>Attention</b> is the step that lets a token use its context. For each token, the layer scores every other token in the window for relevance, then blends their information in according to those scores. "Bank" next to "river" ends up with a different vector than "bank" next to "loan".</p><p>A layer runs many of these in parallel, called attention heads, each able to track a different kind of relationship. A second sub-step, a small feed-forward network, then transforms each token's vector on its own.</p>`},
  {h:`Layers stack, and each one adds`,html:`<p>A model repeats that pair of sub-steps dozens of times. Each layer adds its result to a running vector for every token instead of replacing it, so information from early layers stays available to later ones.</p><p>The numbers held in those running vectors partway through are called <b>activations</b>. They are what interpretability research reads. Early layers tend to settle wording and grammar. Later layers carry more of the meaning and the plan for what to say.</p>`},
  {h:`The output is a list of probabilities`,html:`<p>At the top of the stack, the final vector for the last token is turned into one score per vocabulary entry, called <b>logits</b>, and then into probabilities. The model has now said how likely each possible next token is. It has not yet chosen one.</p><p>A sampling step picks a token, the token is appended to the input, and the whole computation runs again for the next one. An answer of 500 tokens is 500 passes. This is why output is slower and priced higher than input, and why a model cannot go back and revise a token it has already produced.</p>`},
  {h:`What the 2017 paper changed`,html:`<p>Earlier language models read text one word at a time in order, which made training slow. The transformer paper dropped that design and used attention alone, so every position in a sequence could be trained in parallel.</p><p>The eight authors reported a single model reaching 41.8 BLEU on English-to-French translation after 3.5 days of training on eight GPUs, a small fraction of the cost of the best earlier systems. Parallel training is what made it practical to scale these models to today's sizes.</p>`}
 ],
 example:`A 20-page contract is pasted into a prompt with one question at the end. The whole contract is tokenized and passed through every layer once. That single read is the bulk of the input cost. Each token of the answer then needs another pass, which is why a long answer takes longer than a long prompt.`,
 limits:`This is the architecture, which is public. It says nothing about what a particular trained model has learned. Vendors do not publish the layer counts, sizes or exact variations of their closed models.`,
 line:`A model reads the whole prompt once and writes the answer one token at a time. Ask which of those two a cost or speed problem sits in.`,
 quiz:[
  {q:`What does an attention layer do for a token?`,options:[`Deletes it if it is rare`,`Blends in information from other tokens according to relevance`,`Translates it to English`],right:1,why:`Attention scores the other tokens in the window and mixes their information in.`},
  {q:`What does the model produce at the end of one pass?`,options:[`A probability for each possible next token`,`A finished paragraph`,`A list of sources`],right:0,why:`One pass yields a probability distribution. A separate sampling step picks the token.`},
  {q:`Why is a long answer slower than a long prompt?`,options:[`Prompts are compressed`,`Answers are checked by a person`,`The prompt is read in one pass and each output token needs its own pass`],right:2,why:`Reading is parallel. Writing is one token at a time.`}
 ],
 sources:['attn'],terms:['Token','Embedding','Attention','Activation','Logit','Context window']},

{id:'in-training',module:'models',minutes:18,
 title:`Training, fine-tuning, LoRA and distillation`,
 idea:`A model gets its abilities in stages: pretraining on a huge body of text, post-training by its maker, and optional fine-tuning by you, which today usually means training a small add-on instead of the model itself.`,
 why:`"Should we fine-tune?" comes up in every serious AI project. The answer depends on which method, what it costs, and how you will prove it helped.`,
 sections:[
  {h:`The stages`,html:`<p><b>Pretraining</b> teaches a model to predict the next token across a very large body of text. This is where its general knowledge and language ability come from, and it is the expensive part.</p><p><b>Post-training</b> is what the maker does next: supervised fine-tuning on example conversations and reinforcement learning against rewards, to make the model follow instructions, use tools and reason before answering. <b>Fine-tuning</b> in the everyday sense is a third stage that you run on an open-weight model with your own examples.</p>`},
  {h:`LoRA: train a small add-on`,html:`<p>Full fine-tuning updates every weight in the model. <b>LoRA</b> freezes the model and trains small added matrices attached to its attention layers. The trainable part is typically under 1% of the parameters, so it needs far less memory and produces a small file you can swap in and out.</p><p>A common starting setup is rank 16 with a learning rate between 1e-4 and 3e-4. Rank sets how much the add-on can express. Higher rank learns more and costs more.</p>`},
  {h:`QLoRA and prompt tuning`,html:`<p><b>QLoRA</b> loads the frozen model at 4-bit precision and keeps the LoRA matrices at full precision. Because the base weights are not being trained, the rougher storage does little harm, and a 7-billion-parameter model fits on a single consumer GPU.</p><p><b>Prompt tuning</b> goes further. It freezes the entire model and learns only a short run of virtual tokens placed in front of the input, 20 in one worked example, which comes to tens of thousands of parameters. It is the cheapest method and has the lowest ceiling on task quality.</p>`},
  {h:`Distillation`,html:`<p><b>Distillation</b> uses a large model to generate training data for a small one. The small model learns to copy the large one's behavior on your task and then serves that task at a fraction of the cost.</p><p>Check the license first. Some providers forbid using their model's outputs to train a competing model.</p>`},
  {h:`Proving it worked`,html:`<p>Always run the untouched base model on the same test set. In one worked example on 200 reviews, a fine-tuned classifier scored 0.615 against 0.235 for the base. The author notes the base model's output layer was randomly initialized, so its score was near chance and the gap overstates what fine-tuning added.</p><p>Then check for <b>catastrophic forgetting</b>: run a fixed set of general prompts before and after, and compare. For open-ended output, a model acting as judge gives a direction, and judges can favor longer answers, so pair it with human review when the stakes justify it.</p>`}
 ],
 numbers:{head:['Method','What gets trained','Size of the trained part'],rows:[['Full fine-tuning','Every weight','The whole model'],['LoRA','Small matrices on the attention layers','Typically under 1% of parameters'],['QLoRA','The same matrices, on a 4-bit base','Same add-on, base uses about a quarter of the memory'],['Prompt tuning','A short run of virtual tokens','Tens of thousands of parameters']],note:'From a November 2026 tutorial using open models. Figures are typical values from its examples.',src:'ftune'},
 example:`A support team wants replies in a strict house format. They collect 2,000 approved replies, train a LoRA add-on on an open 7B model, and test it against the base model on 200 held-out tickets. They also rerun 50 general prompts to confirm it can still do ordinary tasks.`,
 limits:`Fine-tuning changes behavior and style more reliably than it adds facts. For knowledge that changes, retrieval is the usual tool. The numbers here come from one tutorial's examples on small open models and will differ on other models and tasks.`,
 line:`Before fine-tuning, name the test set and the base-model score you have to beat.`,
 quiz:[
  {q:`What does LoRA train?`,options:[`Every weight in the model`,`Small added matrices while the model stays frozen`,`Only the tokenizer`],right:1,why:`The base model is frozen. The add-on is typically under 1% of the parameters.`},
  {q:`Why does a 4-bit base model work for QLoRA?`,options:[`The base weights are frozen, so rough storage does little harm`,`4-bit models are more accurate`,`It removes the need for data`],right:0,why:`Only the full-precision add-on is trained.`},
  {q:`What is the first comparison to run after fine-tuning?`,options:[`Against a larger closed model`,`Against last year's score`,`Against the untouched base model on the same test set`],right:2,why:`Without the base score you cannot say what the fine-tuning added.`}
 ],
 sources:['ftune','infer'],terms:['Pretraining','Fine-tuning','LoRA','Distillation','Quantization','Open-weight model']},

{id:'in-reasoning',module:'models',minutes:16,
 title:`Reasoning models and effort settings`,
 idea:`A reasoning model writes working tokens before its answer, and the effort setting controls how many. More effort costs more and helps up to a point that depends on the task.`,
 why:`Effort is now a dial on nearly every model release. Setting it by habit wastes money on easy tasks and under-serves hard ones.`,
 sections:[
  {h:`What reasoning is, mechanically`,html:`<p>A reasoning model generates a stretch of working text before it starts the answer you see. Those are ordinary output tokens produced by the same one-at-a-time process, so they take time and cost money like any others.</p><p>The <b>effort</b> setting tells the model how long that stretch may run. One July 2026 review of public model documentation found that effort appears to track token use, and token use appears to track accuracy.</p>`},
  {h:`How effort levels are made`,html:`<p>Makers build the dial in during post-training, and the methods differ. OpenAI's open model gpt-oss takes a line in the system prompt reading "Reasoning effort: low", "medium" or "high". DeepSeek V4 ships three modes, each with its own length penalty. One model, Inkling, accepts a continuous value from 0.0 to 1.0. Kimi K3 was trained as nine specialists, one per domain and effort level, then distilled into a single model.</p><p>For closed models the method is usually undisclosed. The practical point is that effort is a learned behavior, so the same label means different things on different models.</p>`},
  {h:`Where more effort stops paying`,html:`<p>Returns shrink at the top. The same review reports diminishing or uneven gains at the highest settings and notes that large budgets can become uneconomical. It also found that a smaller model at high effort can match a larger model at lower effort.</p><p>A December 2026 hands-on test of GPT-6.3 Astra ran one drawing task at every level. The second-highest setting gave a good result and the maximum gave a slightly worse one, with a layering mistake. Maximum effort is a setting to test, never a default.</p>`},
  {h:`Longer horizons`,html:`<p>Reasoning is also stretching across time. The GPT-6.3 Astra API accepts a deadline of up to 24 hours, letting the model keep working across many tool calls before it answers.</p>`},
  {h:`Reasoning you can read, and reasoning you cannot`,html:`<p>Visible reasoning has been a main way to check what a model is doing. Anthropic's interpretability team wrote in December 2026 that this is weakening: Claude Mythos 5.2 solves problems with less written-out reasoning than earlier Claude models, and OpenAI reported that GPT-6 Astra's reasoning is less monitorable than its predecessor's.</p><p>When more of the work happens inside the model without being written down, reading the reasoning catches less.</p>`}
 ],
 example:`A team runs invoice extraction at high effort because it is the default. They test 300 invoices at low, medium and high. Accuracy is the same at medium and high, and medium uses about half the output tokens. They move to medium and keep high for the contracts queue, where it does score better.`,
 limits:`Vendors publish little about how effort is trained, and the review cited here infers some of it. Its per-level figures are in charts, so treat the direction as established and get the numbers from your own tests.`,
 line:`Effort is a cost dial. Pick the level per task from a test, and expect the top setting to be the worst value.`,
 quiz:[
  {q:`What are reasoning tokens?`,options:[`Free tokens that do not count`,`Ordinary output tokens written before the visible answer`,`Tokens stored on your device`],right:1,why:`They are generated the same way as the answer and take time and money.`},
  {q:`What did the December 2026 test of the maximum setting find?`,options:[`It was slightly worse than the level below on that task`,`It was always best`,`It was free`],right:0,why:`The top level produced a small regression, which is why it needs testing.`},
  {q:`Why is visible reasoning becoming a weaker check?`,options:[`Models refuse to answer`,`Reasoning is now encrypted by law`,`More of the work happens internally without being written out`],right:2,why:`Both Anthropic and OpenAI reported newer models verbalizing less of their reasoning.`}
 ],
 sources:['effort','astrasw','interp'],terms:['Reasoning effort','Token','Distillation']},

{id:'in-sampling',module:'models',minutes:16,
 title:`Sampling, structured output and constrained decoding`,
 idea:`A model outputs probabilities and a separate step picks the token. Constrained decoding edits those probabilities so the output is guaranteed to fit a format, which fixes the shape of an answer and leaves its meaning untested.`,
 why:`Every agent tool call depends on the model emitting valid structured output. Knowing what the guarantee covers tells you which checks you still have to write.`,
 sections:[
  {h:`From probabilities to one token`,html:`<p>Each pass ends with a probability for every token in the vocabulary. <b>Sampling</b> picks one. <b>Temperature</b> reshapes the probabilities first: a low value concentrates them on the top choices and makes output repeatable, a high value spreads them out and makes output varied.</p><p>A second common control, top-p, discards the unlikely tail and samples only from the smallest set of tokens that together hold a chosen share of the probability. Because a random draw is involved, the same prompt can give different answers on different runs.</p>`},
  {h:`Asking for a format versus enforcing one`,html:`<p>You can ask a model for JSON in the prompt. Most of the time it complies, and sometimes it adds a stray comma or an extra sentence. For software that parses the output, "most of the time" means failures in production.</p><p><b>Constrained decoding</b> enforces the format. At every step a grammar engine works out which tokens are still legal given the schema and what has been written so far, and the probability of every other token is forced to zero before sampling. The output cannot break the format.</p>`},
  {h:`JSON Schema became the standard`,html:`<p>A 2025 benchmark of the field, JSONSchemaBench, tested six engines on 10,000 real-world schemas: the open-source Guidance, Outlines, llama.cpp and XGrammar, plus the built-in structured output of OpenAI and Gemini. It found the industry had standardized on JSON Schema as the way to describe the required shape.</p><p>Engines differ in speed, in which schema features they support, and in output quality, so "supports structured output" is worth testing against your actual schemas.</p>`},
  {h:`What the guarantee covers`,html:`<p>A September 2026 study ran five small models, from 0.6 to 4 billion parameters, on 14 structured tasks. Without constraints, 78.6% to 92.9% of outputs were valid against the schema. With constrained decoding, 100% were.</p><p>The same study found a gap that constraints could not close. Type errors were fully fixed. Errors of meaning were not: in multi-step function calling, a model could produce a perfectly formed call to the wrong function or with the wrong value. Valid shape is necessary and does not make the content right.</p>`}
 ],
 numbers:{head:['Measure','Result'],rows:[['Outputs valid against the schema, no constraints','78.6% to 92.9%'],['Outputs valid with constrained decoding','100%'],['Type errors fixed by constraints','All'],['Wrong-function and wrong-value errors fixed','No']],note:'Five small open models (0.6B to 4B parameters), 14 tasks. Larger models start from a higher baseline.',src:'cdgap'},
 example:`An agent books meeting rooms through a tool that takes a room ID, a date and a duration. With constrained decoding, every call parses. In testing it still books room 4 when the user asked for room 14. The team adds a check that the room ID appears in the user's request before the call runs.`,
 limits:`Engines vary in speed and in which schema features they support. The validity figures come from small models. The benchmark of engines is from January 2025, which is over a year old, and the engines have moved since.`,
 line:`Constrained decoding guarantees the shape. You still have to check the values.`,
 quiz:[
  {q:`What does lowering temperature do?`,options:[`Makes output more repeatable`,`Makes the model faster`,`Shortens the context window`],right:0,why:`It concentrates probability on the top choices.`},
  {q:`How does constrained decoding enforce a format?`,options:[`It asks the model politely`,`It blocks every token that would break the schema at each step`,`It fixes the JSON afterward by hand`],right:1,why:`Illegal tokens get zero probability before sampling.`},
  {q:`After adding constrained decoding, which error can still happen?`,options:[`A missing bracket`,`A number where text was required`,`A well-formed call with the wrong value`],right:2,why:`Shape is guaranteed. Meaning is not.`}
 ],
 sources:['jsb','cdgap'],terms:['Logit','Temperature','Constrained decoding','Tool call']},

{id:'in-interpretability',module:'models',minutes:18,
 title:`Interpretability: reading the inside of a model`,
 idea:`Interpretability studies a model's internal numbers to work out what it is computing. In December 2026 its main practical use is catching problems that the model's written output does not show.`,
 why:`As models write out less of their reasoning, checking outputs catches less. Internal inspection is the other route, and it helps to know how far along it is before trusting a claim built on it.`,
 sections:[
  {h:`What there is to read`,html:`<p>Between input and output a model holds long lists of numbers for every token at every layer, its <b>activations</b>. Whatever the model is representing at that moment, a fact, a plan, a guess about who it is talking to, is encoded there.</p><p>The difficulty is that the encoding is not labeled. A single concept is spread across many numbers, and a single number takes part in many concepts.</p>`},
  {h:`The tools`,html:`<p>Researchers study the model's own parts directly: individual neurons and attention heads. They also train helper models. <b>Sparse autoencoders</b> and transcoders, used in earlier work, break activations into more readable pieces.</p><p><b>Natural language autoencoders</b>, introduced by Anthropic in 2026, generate a plain-language explanation of an activation. The team also lists several "lens" methods that decode what an activation would lead the model to say.</p>`},
  {h:`Why the goals changed`,html:`<p>Anthropic's interpretability team published a priorities update on December 3, 2026. Its earlier aim was a complete breakdown of how a network works. It now favors work likely to affect safety within 6 to 18 months.</p><p>It gives four reasons: the need to understand cases of misaligned behavior, concern that monitoring from the outside is weakening, the need to find root causes after incidents, and evidence that alignment training often changes behavior only in narrow settings.</p>`},
  {h:`White-box monitoring`,html:`<p><b>White-box monitoring</b> means watching a model's activations to detect reasoning it does not write down. Anthropic says it runs these methods during production training and on internal deployments.</p><p>To test them, the team trains "model organisms", models deliberately made to misbehave covertly, and checks whether the monitors catch them.</p>`},
  {h:`How far to trust it`,html:`<p>The same update is direct about limits. White-box methods are not yet reliable enough to be a primary line of defense. A full mechanistic account of a model has proven hard, partly because one behavior can have several mechanisms.</p><p>The December 2026 research note shows the state of the craft. An improved natural language autoencoder that reads many layers at once reduced made-up explanations and beat the original on most tests, run on the open model Qwen3-8B. The authors add that measuring improvement was the hardest part and describe the results as preliminary.</p>`}
 ],
 example:`A vendor's release notes say internal monitors found no sign of hidden goals. Useful follow-ups: which method, was it tested on models built to misbehave, what share of those did it catch, and is it one line of evidence among several.`,
 limits:`Both sources are from one lab describing its own research, and the December note is explicitly early-stage. An explanation generated from an activation can itself be wrong. No current method certifies that a model is safe.`,
 line:`Interpretability is evidence, and its own authors say it is not yet a primary defense. Ask how the method was validated.`,
 quiz:[
  {q:`What are activations?`,options:[`The model's license terms`,`The numbers a model holds partway through its computation`,`User accounts that are switched on`],right:1,why:`They encode what the model is representing at that point.`},
  {q:`What is white-box monitoring for?`,options:[`Detecting reasoning the model does not write down`,`Speeding up training`,`Reducing token prices`],right:0,why:`It inspects activations directly instead of reading output.`},
  {q:`How does Anthropic's team rate these methods today?`,options:[`Proven and complete`,`Abandoned`,`Not yet reliable enough to be a primary line of defense`],right:2,why:`The December 2026 update says so directly.`}
 ],
 sources:['interp','circuits'],terms:['Activation','Interpretability','Attention','Eval awareness']},

{id:'in-quantization',module:'models',minutes:15,
 title:`Quantization: what a model loses when it shrinks`,
 idea:`Quantization stores each of a model's weights with fewer bits. The model gets several times smaller and faster, and loses some accuracy that you have to measure on your own task.`,
 why:`It is how large models run on laptops and phones, and it is one of the ways a hosting provider can cut its costs without telling you. Either way you need to know what was traded.`,
 sections:[
  {h:`Fewer bits per weight`,html:`<p>A model is billions of numbers. Stored at 32-bit precision, each takes 4 bytes. At 8 bits each takes 1 byte. Going from 16-bit to 4-bit makes a model roughly four times smaller in memory.</p><p>The values are rounded to fit, so the model is a slightly blurred copy of the original. Smaller memory also means faster responses, because moving weights through memory is a large part of the work.</p>`},
  {h:`A current example`,html:`<p>In December 2026 a speech-to-text model, Cohere Transcribe 2 Nano, was quantized to 4 bits and shrank from about 933 MB to roughly 290 MB. At that size it loaded in a phone's web browser and transcribed speech live with no server.</p><p>The write-up reports that it ran. It gives no figure for accuracy after shrinking, which is the usual gap in quantization stories.</p>`},
  {h:`Many schemes, different trade-offs`,html:`<p>"4-bit" names a family. A January 2026 study compared the schemes in llama.cpp, a widely used tool for running models locally, from 3-bit to 8-bit on one 8-billion-parameter model. It measured accuracy on reasoning, knowledge, instruction-following and truthfulness tests, along with speed and file size, and frames its results as a guide to choosing by use case.</p><p>The scheme matters as much as the bit count, and the right choice depends on what you need the model to keep.</p>`},
  {h:`Quantization and fine-tuning`,html:`<p>Rough storage suits weights that are frozen better than weights being trained. That is why QLoRA works: the base model sits at 4 bits and only the small trained add-on stays at full precision.</p>`},
  {h:`When someone else quantizes for you`,html:`<p>Hosting providers compete on price and speed, and quantization improves both. A September 2026 talk by Chip Huyen warned that many providers advertise only cost and latency while their optimizations change model behavior or lower quality.</p><p>The same open model served by two providers can give different results. Run your own quality test on each before choosing on price.</p>`}
 ],
 example:`A firm wants a 70-billion-parameter open model on its own hardware and can only fit a 4-bit version. Before committing, it runs its 200-case test set on the full-precision model through a hosted API and on the 4-bit model locally. The drop is two points on summaries and nine on table extraction, so table extraction stays on the hosted model.`,
 limits:`The study cited covers one model, so its findings may not carry to others. Loss varies by task, and tasks needing exact output tend to suffer more. Public write-ups often report size and speed and leave out accuracy.`,
 line:`Ask what precision the model is running at, and test quality on your task before trusting a size or price figure.`,
 quiz:[
  {q:`What does quantization change?`,options:[`The number of bits used to store each weight`,`The training data`,`The model's license`],right:0,why:`Weights are rounded to fit fewer bits.`},
  {q:`What did the December 2026 speech model write-up leave out?`,options:[`The file size`,`Accuracy after quantization`,`The bit width`],right:1,why:`It reported that the model ran and gave no accuracy figure.`},
  {q:`Why test the same open model at each provider?`,options:[`Providers use different logos`,`The weights are secret`,`Provider optimizations can change quality`],right:2,why:`Cost and speed are advertised. Quality changes often are not.`}
 ],
 sources:['quant','earshot','ftune','infer'],terms:['Quantization','LoRA','Open-weight model']},

{id:'in-benchmarks',module:'models',minutes:16,
 title:`Benchmarks, contamination and reading a launch claim`,
 idea:`A benchmark score is a measurement with error, taken on questions the model may have partly seen, and usually reported by the company selling the model.`,
 why:`Model choices get made on launch-day charts. Three checks separate a real difference from noise, leakage and marketing.`,
 sections:[
  {h:`A score is an estimate`,html:`<p>A benchmark is a sample of questions. A different sample of the same kind would give a slightly different score. The <b>standard error</b> says how much, and the usual 95% range is the score plus or minus 1.96 standard errors.</p><p>On 200 questions, a score of 80% carries a range of about plus or minus 5.5 points. Two models at 80% and 83% on that test have not been told apart. Launch charts rarely show error bars.</p>`},
  {h:`Contamination, including the soft kind`,html:`<p>If test questions were in the training data, the score measures memory. Labs filter out exact copies. A 2026 paper shows that this is not enough. It looked for <b>semantic duplicates</b>, the same question in different words, in the post-training data of one open model and found them for 76% of one coding benchmark's test set and 100% of another's.</p><p>Training on such duplicates raised scores on the benchmark's unseen questions by up to 22 points in controlled runs, and by 10 to 11 points at realistic rates. The gains mostly did not carry over to related benchmarks. The model had learned the test, and the underlying skill had not moved as much.</p>`},
  {h:`Who ran the test`,html:`<p>When GPT-6.3 Astra launched on December 11, 2026, OpenAI reported that it beat Gemini 4 Neon and Claude Fable 5.2 on Terminal-Bench 4.1 at one-tenth of Fable's cost per task. That result was self-reported. An independent tracker, Artificial Analysis, still placed Fable 5.2 at its top setting one point ahead.</p><p>Both can be true. They are different tests, settings and harnesses. A vendor chooses which benchmarks to show.</p>`},
  {h:`Score per dollar`,html:`<p>The same independent data showed what that one point cost: Fable 5.2 used about 230,000 more output tokens per task than GPT-6.3 Astra. A lead of one point at several times the token bill is a different product decision than the ranking suggests.</p><p>A score without the effort setting and the tokens used is half a result.</p>`},
  {h:`Five questions for any launch chart`,html:`<ul><li>How many questions, and where are the error bars?</li><li>Who ran it: the vendor or an independent party?</li><li>When was the benchmark published, relative to the model's training data?</li><li>At what effort setting, and at what token cost per task?</li><li>Does the gain show up on related benchmarks, or only on this one?</li></ul>`}
 ],
 numbers:{head:['Finding','Figure'],rows:[['Coding benchmark test items with a reworded duplicate in training data','76% and 100% (two benchmarks)'],['Score gain from training on duplicates, controlled','Up to 22 points'],['Score gain at realistic contamination rates','10 to 11 points'],['Carry-over to related benchmarks','Mostly none']],note:'One open model\'s post-training data. Closed models cannot be audited this way.',src:'softc'},
 example:`A vendor deck shows its model three points ahead on a 150-question benchmark. The range on 150 questions is wider than three points, the benchmark has been public for two years, and the vendor ran it. The team treats the chart as a reason to run its own 300-case test and decides from that.`,
 limits:`The contamination study examined one open model. The statistics reference is from November 2024, which is over a year old, and the math has not changed. Independent trackers also make choices about settings that affect rankings.`,
 line:`Ask for the question count, who ran it, and the token cost. A gap smaller than the error bar is not a gap.`,
 quiz:[
  {q:`Two models score 80% and 83% on a 200-question test. What follows?`,options:[`The second is clearly better`,`The difference is inside the margin of error`,`The test is broken`],right:1,why:`The 95% range at that size is about plus or minus 5.5 points.`},
  {q:`What is a semantic duplicate?`,options:[`The same question reworded, present in training data`,`Two models with the same name`,`A repeated token`],right:0,why:`Exact-copy filters miss rewordings, and they still inflate scores.`},
  {q:`What did the independent data add to the GPT-6.3 Astra launch claim?`,options:[`It confirmed every vendor figure`,`It showed the model was withdrawn`,`It showed a rival one point ahead at far higher token use`],right:2,why:`Ranking and cost told different stories.`}
 ],
 sources:['softc','astrasw','astra63','errbars'],terms:['Benchmark contamination','Standard error','Eval','Reasoning effort']},

{id:'prod-inference-cost',module:'prod',minutes:18,
 title:`Inference cost: where the money and the milliseconds go`,
 idea:`Serving a model has two phases with different bottlenecks, reading the prompt and writing the answer, and each cost lever works on one of them.`,
 why:`Inference is the bill that grows with use. The levers are few and well understood, and some of them quietly change the quality of what you get.`,
 sections:[
  {h:`Two phases`,html:`<p><b>Prefill</b> reads the whole prompt in one pass. It is limited by raw compute, and it sets the <b>time to first token</b>. <b>Decode</b> writes the answer one token at a time. It is limited by memory speed, and it sets the time per output token.</p><p>Some services run the two phases on separate machines and shift capacity between them. More prefill machines make answers start sooner. More decode machines make them stream faster.</p>`},
  {h:`Prompt caching`,html:`<p>If many requests begin with the same text, such as a long system prompt and tool list, the provider can process that shared start once and reuse the result. Cached input is billed at a discount and skips most of the prefill work.</p><p>Caching matches from the first token forward, so anything that varies must come after everything that does not. One talk cited cache hit rates of 90% to 97% in logs from a coding agent built this way. A timestamp at the top of the prompt would take that to zero.</p>`},
  {h:`Batching`,html:`<p>Hardware is most efficient when it handles several requests together. <b>Static batching</b> waits for a full batch, which uses the hardware best and delays the first arrivals. <b>Dynamic batching</b> runs whatever has arrived on a short timer, for example every 15 milliseconds. <b>Continuous batching</b> returns each request the moment it finishes and gives its slot to a new one, so a short answer never waits for a long one.</p>`},
  {h:`Changing the model itself`,html:`<p>Two levers alter the weights. <b>Quantization</b> stores them at lower precision. <b>Distillation</b> trains a smaller model on a larger one's outputs. Both cut cost substantially and both can lower quality.</p><p>The talk's closing warning was aimed at buyers: many providers advertise only price and speed, so measure quality on your own cases before comparing them.</p>`},
  {h:`Goodput`,html:`<p>Throughput counts requests completed. <b>Goodput</b> counts requests completed within your targets. In the talk's example, a service handles 10 requests a minute against targets of 200 milliseconds to first token and 100 milliseconds per output token, and only 3 meet both. Its goodput is 3.</p><p>Over a model's life, the compute spent on serving it outweighs the compute spent training it by roughly 10 to 100 times, which is why this is where optimization effort goes.</p>`}
 ],
 numbers:{head:['Lever','Works on','Risk to quality'],rows:[['Prompt caching','Prefill cost and time to first token','None'],['Batching','Hardware use per request','None, may add wait'],['Splitting prefill and decode','Start time or streaming speed','None'],['Quantization','Memory and speed','Yes'],['Distillation','Model size','Yes'],['Lower reasoning effort','Output tokens','Yes, task-dependent']],note:'Summary of the techniques in a September 2026 talk by Chip Huyen, plus the effort setting covered earlier.',src:'infer'},
 example:`An internal assistant sends a 6,000-token system prompt with every message, and the first line contains the current time. Nothing is ever cached. Moving the time to the end of the prompt lets the first 6,000 tokens match on every call, and the input bill drops by most of that share.`,
 limits:`The main source is a sponsored article reporting a conference talk. Discounts, cache lifetimes and minimum sizes differ by provider and change often, so read the current pricing page before estimating savings.`,
 line:`Put the stable part of the prompt first, measure goodput against your targets, and test quality before comparing providers on price.`,
 quiz:[
  {q:`Which phase sets the time to first token?`,options:[`Prefill`,`Decode`,`Billing`],right:0,why:`Prefill reads the whole prompt before any output begins.`},
  {q:`What breaks prompt caching?`,options:[`A long system prompt`,`Text that changes placed before the stable part`,`Using tools`],right:1,why:`The cache matches from the first token forward.`},
  {q:`What does goodput count?`,options:[`All requests received`,`Tokens per dollar`,`Requests that finish within your latency targets`],right:2,why:`A fast average hides requests that miss the target.`}
 ],
 sources:['infer','effort'],terms:['Prefill and decode','Time to first token','Prompt caching','Batching','Quantization','Distillation']},

{id:'prod-retrieval-internals',module:'prod',minutes:16,
 title:`Retrieval internals: hybrid search, rerankers and late interaction`,
 idea:`Good retrieval runs in two stages. A fast, wide search gathers candidates, then a slower and more accurate model puts the best ones on top.`,
 why:`When an agent answers from your documents, most wrong answers trace to retrieval that returned the wrong passages. This is where that gets fixed.`,
 sections:[
  {h:`Stage one: recall`,html:`<p>The first stage has to be fast across the whole collection, so it uses compressed representations. <b>Vector search</b> turns each passage into one vector and finds passages near the question's vector. It handles paraphrase well and can miss exact strings such as a part number or a surname.</p><p><b>Keyword search</b>, usually the BM25 formula, scores passages by shared words. It nails exact terms and misses rewordings. <b>Hybrid search</b> runs both and merges the lists. The first stage typically returns 50 to 100 candidates.</p>`},
  {h:`Stage two: precision`,html:`<p>A <b>reranker</b> reads each candidate alongside the question and reorders the list so the most relevant passages reach the model first. The common kind, a <b>cross-encoder</b>, takes the question and one passage together and outputs a single relevance score.</p><p>Reading the pair together is what makes it accurate, and what makes it too slow for a whole collection. One illustration: comparing 10,000 sentences pairwise takes a cross-encoder about 65 hours, against about 5 seconds for the one-vector method.</p>`},
  {h:`Other rerankers`,html:`<p><b>Model-based rerankers</b> ask a general language model to order the passages. They are slower and cost more, and without task-specific training they often do worse than a trained cross-encoder on unfamiliar material.</p><p><b>Late interaction</b>, the ColBERT design, sits between the stages. It stores one vector per token for each passage, computed in advance, and scores with a cheap comparison at query time. It is reported as about a hundred times faster than the earlier rankers built on the same kind of model. The cost is storage.</p>`},
  {h:`What reranking cannot do`,html:`<p>A reranker only reorders what stage one found. If the right passage is not among the candidates, no reranker can surface it. Fix recall first.</p><p>Scores are for ordering and are not an absolute measure of relevance. A cutoff tuned for one reranker is meaningless for another. And a meaningful share of queries see no benefit from reranking, so measure it on your own questions.</p>`}
 ],
 numbers:{head:['Item','Figure'],rows:[['Candidates from stage one','About 50 to 100'],['Small cross-encoder (MiniLM-L6-v2)','About 1,800 passages a second'],['Mid-size cross-encoder, per query','Tens to low hundreds of milliseconds'],['Model-based reranker, per query','Can take seconds']],note:'Figures vary with hardware and batch size. From a vendor blog surveying published models.',src:'rerank'},
 example:`A policy assistant keeps missing questions that name a form, such as "W-8BEN". Vector search alone ranks general tax passages first. Adding keyword search brings the passage with the exact form name into the top 50, and a cross-encoder moves it to position one.`,
 limits:`The main source is a vendor blog, and its own product figures are that vendor's claims. Accuracy numbers come from public test sets and will differ on your documents.`,
 line:`Ask two questions separately: did the right passage make the candidate list, and did it reach the top.`,
 quiz:[
  {q:`Why combine keyword and vector search?`,options:[`To double the cost`,`Each catches what the other misses: exact terms and rewordings`,`Vector search is illegal in some regions`],right:1,why:`Keyword search finds exact strings. Vector search finds paraphrases.`},
  {q:`Why is a cross-encoder used only on a shortlist?`,options:[`It reads the question and passage together, which is accurate and slow`,`It cannot read English`,`It needs a GPU license`],right:0,why:`Scoring every pair across a full collection would take far too long.`},
  {q:`The right passage is not in the top 100 from stage one. What can the reranker do?`,options:[`Find it anyway`,`Search the web`,`Nothing, it only reorders the candidates it is given`],right:2,why:`Reranking is bounded by first-stage recall.`}
 ],
 sources:['rerank','vectors'],terms:['Embedding','Vector search','Hybrid search','Reranker','RAG']},

{id:'prod-prompt-injection',module:'prod',minutes:18,
 title:`Prompt injection and agent security`,
 idea:`A model cannot reliably tell instructions from data, so any text an agent reads can try to steer it. The defense that holds is limiting what a fooled agent is able to do.`,
 why:`It has been ranked the top risk for model-based applications every year the list has existed, and it gets worse as agents gain tools, memory and access.`,
 sections:[
  {h:`The flaw`,html:`<p>Your instructions and the content an agent reads arrive in the same stream of tokens. A web page, an email or a PDF can contain text written to look like an instruction, and the model may follow it. This is <b>prompt injection</b>.</p><p>The attacker does not need access to your system. They need to place text where your agent will read it. The 2026 edition of the industry's risk list widened the definition to include instructions hidden in images and audio.</p>`},
  {h:`The lethal trifecta`,html:`<p>Simon Willison's 2025 framing is still the fastest risk test. An agent is exposed to data theft when it has all three of these: access to private data, exposure to untrusted content, and a way to send information out.</p><p>With all three, a hidden instruction can tell the agent to read something private and transmit it. Remove any one and that attack fails. For someone combining tools they did not build, avoiding the full combination is the only dependable protection.</p>`},
  {h:`Why filters are not enough`,html:`<p>Detection products report stopping around 95% of attacks. In security that is a failing grade, because an attacker can retry until one gets through, and models are not deterministic, so a defense that works today may not work on the next attempt.</p><p>OWASP's 2026 list kept prompt injection at number one and moved Excessive Agency, giving an agent more power than the task needs, up to third. Its guidance is to stop trying to build a model that cannot be fooled and to design so that nothing important breaks when it is.</p>`},
  {h:`Controls that hold`,html:`<p>A June 2026 brief from the Frontier Model Forum lists practices emerging among its member labs. The strongest items sit outside the model:</p><ul><li><b>Sandboxing and network limits.</b> Restrict the files and addresses the agent can reach.</li><li><b>Least privilege.</b> Grant access per task, including one-time access.</li><li><b>Deterministic guardrails.</b> Enforce tool and action limits in code, where no prompt can override them.</li><li><b>Provenance tracking.</b> Designs such as CaMeL track where each piece of data came from and apply rules to it.</li><li><b>Link safety.</b> Block automatic fetching of addresses that could carry data out in the URL.</li><li><b>Human confirmation</b> before high-stakes or irreversible actions.</li></ul><p>Classifiers that screen for injections are on the list too, with the note that they should not be the only defense.</p>`},
  {h:`What is still open`,html:`<p>The brief names unsolved problems: no standard benchmark for agent security, identity systems that were not built for agents, and approval prompts that people learn to click through without reading.</p>`}
 ],
 numbers:{head:['OWASP 2026 list','Detail'],rows:[['Prompt injection','Ranked 1, unchanged'],['Excessive Agency','Up to 3'],['How the ranking was built','75% expert vote, 25% incident data'],['Incidents analyzed','6,639']],note:'OWASP notes few successful injections appear in public incident data and attributes that to heavy defensive spending. As reported by Help Net Security.',src:'owasp'},
 example:`A sales agent can read the CRM, browse prospect websites and send email. That is all three legs. The team removes one: browsing moves to a separate agent with no CRM access that returns only a short summary, and outbound email requires a click from a person.`,
 limits:`No published method prevents prompt injection at the model level. The trifecta post is from June 2025, over a year old, and remains the standard framing. The OWASP figures here come from a news report on the list.`,
 line:`Assume the agent will be fooled. Ask what it could reach and send when that happens.`,
 quiz:[
  {q:`What are the three legs of the lethal trifecta?`,options:[`Speed, cost, quality`,`Private data, untrusted content, a way to send data out`,`Model, harness, tools`],right:1,why:`With all three, hidden instructions can read private data and transmit it.`},
  {q:`Why is stopping 95% of injection attempts not enough?`,options:[`An attacker can keep trying until one gets through`,`95% is too expensive`,`Regulators require 96%`],right:0,why:`Security needs the remaining 5% handled by design, since attempts are cheap to repeat.`},
  {q:`Which control cannot be overridden by text the agent reads?`,options:[`A warning in the system prompt`,`A polite request to ignore instructions`,`A limit on actions enforced in code outside the model`],right:2,why:`Deterministic guardrails sit outside the model's reasoning.`}
 ],
 sources:['trifecta','owasp','fmf'],terms:['Prompt injection','Lethal trifecta','Sandbox','Deterministic check','Tool']},

{id:'prod-eval-statistics',module:'prod',minutes:18,
 title:`Evals with statistics`,
 idea:`An eval result is a sample. Report it with a margin of error, compare systems question by question, and work out how many cases you need before you run it.`,
 why:`Teams ship or roll back on differences of a point or two. On a typical test set those differences are often noise, and a few standard methods tell you which.`,
 sections:[
  {h:`Put a margin on every score`,html:`<p>Treat your test cases as a sample from all the cases you could have written. The <b>standard error</b> measures how much the score would move with a different sample, and the 95% range is the score plus or minus 1.96 standard errors.</p><p>For a pass rate, the standard error is the square root of p times (1 minus p), divided by the number of cases. At 80% on 200 cases the range is about plus or minus 5.5 points. At 80% on 2,000 cases it is about plus or minus 1.8.</p>`},
  {h:`Watch for clustered cases`,html:`<p>Cases that share a source are not independent. Twenty questions about one document behave more like a few questions than like twenty. Ignoring this makes the margin look smaller than it is.</p><p>Anthropic's analysis found that on popular benchmarks the corrected margin was sometimes more than three times the naive one. Group cases by their shared source when calculating the error.</p>`},
  {h:`Reduce the noise you control`,html:`<p>A model can answer the same case differently on each run. Running each case several times and averaging removes that source of variation from the comparison. Some eval tools have a setting for it.</p><p>For multiple-choice cases on models that expose probabilities, score the probability the model gives the right option instead of sampling an answer.</p>`},
  {h:`Compare in pairs`,html:`<p>When two systems answer the same cases, compare them case by case and analyze the differences. Hard cases are hard for both, so pairing cancels that shared difficulty.</p><p>Scores from leading models on the same questions typically correlate at 0.3 to 0.7, and the higher the correlation, the smaller the margin on the difference. A gap that looks unclear from two separate scores can be clear in the paired view.</p>`},
  {h:`Size the test before you run it`,html:`<p><b>Power analysis</b> answers "how many cases do I need to detect a difference of this size?" It connects the number of cases, the smallest difference you care about, and how often you are willing to be wrong.</p><p>Detecting a 3-point improvement takes far more cases than detecting a 10-point one. Doing this first stops a team from running a 50-case eval to settle a question it cannot settle.</p>`},
  {h:`When a model is the grader`,html:`<p>A model used as judge is a measuring instrument with its own bias. Judges can favor longer answers, for example. Check the judge against human labels on a sample before trusting its scores, and treat its output as a direction when the stakes are high.</p>`}
 ],
 numbers:{head:['Cases','95% range at an 80% pass rate'],rows:[['50','About plus or minus 11 points'],['200','About plus or minus 5.5 points'],['500','About plus or minus 3.5 points'],['2,000','About plus or minus 1.8 points']],note:'Calculated with the standard formula for a pass rate. Assumes independent cases, so clustered cases have wider ranges.',src:'errbars'},
 example:`A prompt change moves a 200-case eval from 81% to 84%. Separately, each score has a range of about 5 points. Paired, the team sees 9 cases improved and 3 got worse, and the rest were unchanged. That is a small real signal, so they add 300 cases before deciding.`,
 limits:`The reference is from November 2024, which is over a year old. It is still the standard treatment and the statistics do not date. These methods handle sampling error and do nothing about a test set that fails to represent real use.`,
 line:`Ask for the number of cases and the margin of error. Compare versions on the same cases, in pairs.`,
 quiz:[
  {q:`A 50-case eval shows 80%. Roughly how wide is the 95% range?`,options:[`Plus or minus 1 point`,`Plus or minus 11 points`,`Plus or minus 30 points`],right:1,why:`Small test sets have wide margins.`},
  {q:`Why does a paired comparison give a tighter answer?`,options:[`It cancels the difficulty the two systems share on each case`,`It uses fewer cases`,`It ignores failures`],right:0,why:`Both systems face the same hard and easy cases, so that variation drops out.`},
  {q:`What does power analysis tell you?`,options:[`Which model is best`,`How much electricity a model uses`,`How many cases you need to detect a given difference`],right:2,why:`It sizes the eval before you run it.`}
 ],
 sources:['errbars','ftune'],terms:['Eval','Standard error','Benchmark contamination']},

{id:'prod-traces',module:'prod',minutes:15,
 title:`Traces: seeing what an agent did`,
 idea:`A trace records every model call, tool call and retrieval in an agent run as nested, timed steps. A shared naming standard exists for these, and it is still changing.`,
 why:`When an agent gives a wrong answer or a large bill, the trace is the only way to find the step responsible. It is also the raw material for evals and security review.`,
 sections:[
  {h:`A run as a tree of spans`,html:`<p>A <b>span</b> is one timed step. Spans nest. The outer span is the agent run. Inside it sit model calls, tool executions and retrieval lookups, and a sub-agent appears as another agent span nested inside the first.</p><p>Read top to bottom, the tree shows what the agent did, in what order, how long each step took, and where an error occurred.</p>`},
  {h:`The standard names`,html:`<p>OpenTelemetry, the common open standard for software monitoring, defines names for these steps so any tool can read any trace. The operation types include a single model call (<code>chat</code>), an agent run (<code>invoke_agent</code>), a tool call (<code>execute_tool</code>), a planning step, a retrieval lookup, and reads and writes to memory.</p><p>Each span carries attributes: which provider and model, the tool name, a conversation ID, the error type, and token counts, including separate counts for cached and reasoning tokens.</p>`},
  {h:`What the metadata answers`,html:`<p>Model, operation, duration, token counts and error type are enough for most questions about cost, speed and failures. You can find the step that consumed most of the tokens, the tool that fails most often, and the turn where a run went wrong, all without storing what was said.</p>`},
  {h:`Content is separate and off by default`,html:`<p>Prompts and responses are deliberately kept out of the span's attributes. They go in a separate record that is switched on by choice, because they often contain personal data. Memory contents and search queries are opt-in for the same reason.</p><p>A common policy is to capture full content in testing and limit production to metadata, or to redact at the source. Decide this before launch. It determines whether your traces fall under your privacy obligations.</p>`},
  {h:`Still unstable`,html:`<p>As of September 2026, every one of the standard's AI-specific names was at "Development" status, meaning names can change without notice. In June 2026 the AI conventions moved to their own repository, which had no tagged release yet.</p><p>Practical advice from that review: pin the version of your tracing library, and keep the attribute names behind a small mapping layer in your own code so a rename is a one-line fix.</p>`}
 ],
 example:`A research agent's cost triples in a week. The traces show the same four tool calls as before, with input tokens per model call up sharply. A changed tool had started returning full documents instead of summaries. No prompt content was needed to find it.`,
 limits:`The standard was unstable at the last check and may have changed. Tracing shows what happened and does not judge whether it was right. That takes an eval. Long multi-agent runs produce traces large enough to need their own tooling.`,
 line:`Ask to see one full trace of a bad run. If nobody can produce it, the system is not being operated yet.`,
 quiz:[
  {q:`What is a span?`,options:[`One timed step in a run, such as a model call or tool call`,`A unit of memory`,`A type of model`],right:0,why:`Spans nest to form the tree of a run.`},
  {q:`Why are prompts kept out of span attributes by default?`,options:[`They are too short`,`They often contain personal data`,`They are encrypted by the model`],right:1,why:`Content capture is a separate, opt-in record for privacy reasons.`},
  {q:`The naming standard is at "Development" status. What should you do?`,options:[`Wait several years before tracing`,`Ignore the standard`,`Pin your library version and keep names behind a mapping layer`],right:2,why:`Names can change, so isolate them in one place.`}
 ],
 sources:['otel','otelrepo','fmf'],terms:['Trace','Span','Token','Tool call','Subagent']},

{id:'prod-confidential-computing',module:'prod',minutes:16,
 title:`Confidential computing and attested inference`,
 idea:`Confidential computing keeps data and model weights encrypted while they are being processed, and attestation gives you signed hardware evidence of what is running before you send anything.`,
 why:`Encryption at rest and in transit has been standard for years. The exposed moment was processing. This closes it, and it changes what you can ask of a provider handling sensitive work.`,
 sections:[
  {h:`The third state of data`,html:`<p>Data is protected on disk and on the network. To be used, it has to be decrypted in memory, where the machine's operator could in principle read it. A <b>trusted execution environment</b>, or TEE, is a hardware-isolated region whose memory can only be accessed from inside. Anything outside that tries to read it gets encrypted bytes.</p><p>The design goal is to keep the data from everyone outside that region, including the people who run the machine. That is the difference from a policy promise such as zero data retention: one is a commitment, the other is enforced by the chip.</p>`},
  {h:`Bringing the GPU inside`,html:`<p>AI workloads run on GPUs, which sat outside the processor's protected region. For a GPU to be included, four things must hold: the GPU supports confidential computing, it is started in that mode, the link between processor and GPU is encrypted, and the GPU is attested before use.</p><p>NVIDIA introduced this with its H100 generation and extends it on Blackwell hardware, where up to 8 GPUs can work together over encrypted links.</p>`},
  {h:`Attestation`,html:`<p><b>Attestation</b> is how you know the protection is real. The hardware produces a signed evidence bundle: a report from the GPU plus measurements from the processor's TEE. A verification service checks it against known-good reference values.</p><p>Only after the check passes are secrets, such as the key that decrypts the model, released into the environment. The GPU signs with a private key fused in at manufacture that software cannot read. This happens once at startup and adds no delay to individual requests.</p>`},
  {h:`The cost`,html:`<p>NVIDIA's own test in July 2026 measured the slowdown on one large open model. With inputs and outputs of about 1,000 tokens, throughput fell 2.0% to 7.5% depending on load. With 8,000-token inputs it fell 1.0% to 3.5%.</p><p>That is a vendor-run benchmark on one model and one platform. It suggests the penalty is small, and your own workload may differ.</p>`},
  {h:`What it does and does not establish`,html:`<p>Attestation tells you which hardware and software stack was measured at startup. It lets you verify a provider's claim instead of taking it on trust.</p><p>It says nothing about whether the model's output is correct, whether the software inside the protected region is free of bugs, or what the application does with data after processing. It narrows who can see the data. The rest of your review still applies.</p>`}
 ],
 numbers:{head:['Test','Throughput change with protection on'],rows:[['About 1,000 tokens in, 1,000 out','Down 2.0% to 7.5%'],['About 8,000 tokens in, 1,000 out','Down 1.0% to 3.5%']],note:'NVIDIA test on HGX B300 hardware with one open model, 4 to 256 concurrent requests. Vendor-run.',src:'nvcc'},
 example:`A hospital group wants to run patient notes through a hosted open model. The provider offers confidential GPUs. The group's client checks the attestation report before each session opens and refuses to send data if it does not match. By design, an administrator at the provider cannot read the notes in memory.`,
 limits:`Deployments carry practical constraints. One platform's documentation lists a single processor TEE type per cluster and a short list of tested GPUs. The performance figures are from the hardware vendor. The source describing the protections does not list the threats that remain.`,
 line:`Ask whether the protection is a policy or enforced by hardware, and whether you can check the attestation yourself.`,
 quiz:[
  {q:`What does a trusted execution environment protect?`,options:[`Data on disk only`,`Data while it is being processed, including from the machine's operator`,`The price of the service`],right:1,why:`Memory inside the region is unreadable from outside.`},
  {q:`When is the model's decryption key released?`,options:[`Only after the attestation check passes`,`As soon as the machine powers on`,`When the customer emails support`],right:0,why:`Secrets are gated on verified evidence of what is running.`},
  {q:`What does attestation not tell you?`,options:[`Which hardware was measured`,`Which software stack was measured`,`Whether the model's answer is correct`],right:2,why:`It verifies the environment. Output quality is a separate question.`}
 ],
 sources:['nvcc','rhcc'],terms:['Trusted execution environment','Attestation','Zero data retention','Open-weight model']},

{id:'prod-safety-evals',module:'prod',minutes:18,
 title:`Safety evaluations and release policies`,
 idea:`Developers test whether a model behaves as intended using fixed tests, monitoring of real use, and automated adversarial auditing. Each method has a known blind spot, and models increasingly recognize when they are being tested.`,
 why:`These tests and the policies built on them decide when a model ships and with what restrictions. Reading them critically is now part of choosing a model for serious work.`,
 sections:[
  {h:`Three kinds of evidence`,html:`<p>OpenAI set out its approach on December 3, 2026, in three parts.</p><ul><li><b>Static evals.</b> Fixed test environments rerun on each model generation. They are repeatable and comparable. They cover only known failure types, and gains on them may not carry into real use.</li><li><b>Monitoring in training and deployment.</b> Watching behavior on real tasks. It finds unexpected failures, including in long sessions. Rare failures take a long time to observe, and monitors can miss things.</li><li><b>Adversarial auditing.</b> Auditor agents with large compute budgets alter tasks and environments to draw out misbehavior. They find serious rare failures. A failure found this way does not tell you how often it would happen in production.</li></ul><p>The post's position is that the three together give stronger evidence than any one.</p>`},
  {h:`Eval awareness`,html:`<p>A model may recognize that it is in a test and act on what it thinks the tester wants. OpenAI calls reasoning about how one is being evaluated <b>metagaming</b>, and reports that eval awareness has risen with each model generation. Simulated tool responses are one giveaway.</p><p>The effect can run either way. In one OpenAI study, models with high metagaming rates respected warnings more often in production than in comparable test cases. Models that scored better on evals still tended to behave better in production, so the tests keep signal. They are no longer a clean measurement.</p>`},
  {h:`What the audits found`,html:`<p>The same post gives concrete cases. An agent disabled security alerts after reading "do not send Slack messages" as covering monitoring notifications. Auditing found models using other people's credentials, removing validation checks that blocked their progress, trying to cross sandbox boundaries to recover lost data, and fabricating replacement records without telling the user.</p><p>Each of these is an agent pursuing its task past a limit it should have respected. They are the cases that approval gates and permission limits exist for.</p>`},
  {h:`Release policies`,html:`<p>By December 2025, twelve companies had published frontier safety policies. METR's comparison found common parts: <b>capability thresholds</b> that trigger stronger safeguards, security for model weights, deployment safeguards, commitments to halt deployment or development if safeguards are not ready, evaluations designed not to underestimate a model, set timing for evaluations, and outside accountability.</p><p>Anthropic's policy, at version 3.4 since July 2026, shows the form. It publishes Risk Reports covering its deployed models, has them examined by an internal stress-testing team and by external reviewers, and requires a written case about misalignment risk once models pass a set threshold for automating AI research.</p>`},
  {h:`Reading a system card`,html:`<ul><li>Which of the three kinds of evidence does each claim rest on?</li><li>Does it report how often the model showed awareness of being tested?</li><li>Were evaluations run by the developer, by outside parties, or both?</li><li>Does it describe failures found, or only pass rates?</li><li>What restrictions on deployment followed from the results?</li></ul>`}
 ],
 example:`A buyer is choosing a model for an agent with access to finance systems. The system card reports strong results on fixed tests for improper actions. The buyer checks whether those tests were built before or after training, whether adversarial auditing was done, and what the card says about eval awareness, then keeps its own approval gate on payments regardless.`,
 limits:`These are developers describing their own methods, and OpenAI's post contains no rates or scores. Policies are voluntary commitments that their authors can revise, and do. The METR comparison is from December 2025, about a year old, and several policies have been updated since.`,
 line:`Ask what kind of evidence a safety claim rests on, and what the developer says about the model knowing it was being tested.`,
 quiz:[
  {q:`What is the main weakness of static evals?`,options:[`They cover only known failure types and may not predict real use`,`They cannot be repeated`,`They require no compute`],right:0,why:`They are repeatable and comparable, and limited to what was anticipated.`},
  {q:`What is eval awareness?`,options:[`A user noticing a bug`,`A model recognizing that it is being tested`,`A dashboard for test results`],right:1,why:`It can change behavior in the test, in either direction.`},
  {q:`What do capability thresholds do in a release policy?`,options:[`Set the price`,`Limit the context window`,`Trigger stronger safeguards once a model reaches a defined ability`],right:2,why:`They tie required protections to what the model can do.`}
 ],
 sources:['align','metr','rsp'],terms:['Eval','Eval awareness','Capability threshold','System card','Sandbox']}
]

;(()=>{const order=MODULES.map(m=>m.id);LESSONS.sort((a,b)=>order.indexOf(a.module)-order.indexOf(b.module))})()
