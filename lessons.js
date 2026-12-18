'use strict'
// Moth Lab course content. Edit this file to change lessons.
// Every source was opened and checked on the date in CHECKED. Dates are publish dates.
const CHECKED='2026-12-18'

const SRC={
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
 ibm:{label:'Quantum Business Foundations (free course)',org:'IBM Quantum Learning',date:'',url:'https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations'}
}

const GLOSSARY={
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
 {id:'data',title:'Systems and data',blurb:'The data layer every agent depends on: who can see which row, search by meaning, and how retrieval changed.',
  deeper:['Kleppmann and Riccomini, Designing Data-Intensive Applications, 2nd edition (book): https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/']},
 {id:'quantum',title:'Quantum for the room',blurb:'What a quantum computer is good for, what it breaks, the dates that are now official, and how to read a headline.',
  deeper:['IBM Quantum Business Foundations (free course): https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations','Sutor, Dancing with Qubits (book): https://www.packtpub.com/en-us/product/dancing-with-qubits-9781837636754']}
]

const LESSONS=[
// ───────────────────────── Module 1
{id:'what-an-agent-is',module:'agents',minutes:8,
 title:'What an agent is',
 idea:'An agent is a model working in a loop: it chooses an action, sees what happened, and chooses the next one until the job is done.',
 why:'Every agent conversation with a client starts here. If you can draw the loop, you can ask the useful questions about any product: what can it see, what can it do, and what stops it.',
 sections:[
  {h:'Chat versus agent',html:`<p>A chat answers once. You ask, it replies, and you decide what to do next.</p><p>An <b>agent</b> keeps going. It reads the request, decides on a step, takes it, looks at the result, and decides again. That repeat is called the <b>loop</b>.</p>`},
  {h:'The four parts',html:`<ul><li><b>Model.</b> The AI system doing the thinking.</li><li><b>Tools.</b> The actions it can ask for: search the inbox, read a file, create an invoice.</li><li><b>Context window.</b> Everything the model can see right now. It has a size limit, and answers get worse as it fills with clutter.</li><li><b>Harness.</b> The software around the model. It runs the loop, carries out each tool call, and enforces limits such as a maximum number of steps, a spending cap, or an approval before anything is written.</li></ul><p>Anthropic's current guide describes the default design as one model and one context window running an open-ended tool loop, with the limits set in the harness.</p>`},
  {h:'One job, traced',html:`<p>Request: "Find the unpaid invoices over 60 days and draft a reminder for each."</p><ol><li>The model asks for the tool <i>list invoices</i>. The harness runs it and returns 14 rows.</li><li>The model filters them, then asks for <i>get customer contact</i> three times.</li><li>The model writes three drafts and asks for <i>save draft</i>.</li><li>The harness stops at <i>send</i>, because sending needs a person's approval.</li></ol><p>The model planned and revised as results came in. Nobody scripted the steps in advance.</p>`}
 ],
 limits:'An agent is only as good as what it can see and do. A strong model with the wrong tools, or with a context window full of junk, performs badly. When an agent fails, check the tools and the context before blaming the model.',
 line:'An agent is a model in a loop with tools. Tell me what it can see, what it can do, and what stops it.',
 quiz:[
  {q:'What makes something an agent and more than a chat?',options:['It uses the largest model','It repeats: act, see the result, decide again','It has a friendly name'],right:1,why:'The loop is the difference. A chat answers once. An agent keeps choosing steps until the job is done or a limit stops it.'},
  {q:'Where do limits such as a spending cap or an approval step live?',options:['In the harness','In the model\'s training','In the user\'s browser'],right:0,why:'The harness is the software around the model. It runs the loop and enforces the limits.'},
  {q:'An agent gives poor answers late in a long job. What do you check first?',options:['Whether the vendor changed its logo','Whether the context window has filled with clutter','Whether the job started on a Monday'],right:1,why:'The context window has a size limit and quality drops as it fills. Check what the agent can see before blaming the model.'}
 ],
 sources:['fold','managed'],terms:['Agent','Model','Tool','Tool call','Context window','Harness']},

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
 why:'"Can it connect to our systems?" is the first practical question in any agent project. The answer in 2026 is usually MCP, and you should be able to say what that is in a sentence.',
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
 why:'Teams keep asking which model to buy. The larger gains in 2026 are coming from the environment the model works in. This is also where an operator adds the most value, because it is process design.',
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
 why:'Without evals, every change to an agent is a guess. With them, "is the new version better?" has an answer. This is the single most transferable skill in the course, and it needs no engineering.',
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
 why:'Most stalled agent projects were the wrong use case or started before the groundwork existed. A clear intake saves months. This is advisory work an operator can lead.',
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
 why:'Apps built quickly with AI tools often ship with this switched off, which can leave every row readable by anyone on the internet. It is the first thing to check in any data review, and you can check it without writing code.',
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
 why:'This is the machinery under "chat with your documents". Knowing how it works tells you why such systems miss obvious answers and what to ask when one does.',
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
 why:'"We tried RAG and it wasn\'t good" is a common client story. Usually they built the 2023 version. You should be able to say what changed and what new risks came with it.',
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
 why:'Executives hear "quantum" in board meetings and vendor pitches. You need a calm, accurate picture: what it is, what it is for, and where the real near-term impact sits.',
 sections:[
  {h:'Bits and qubits',html:`<p>A normal computer stores information in <b>bits</b>. Each bit is a switch: 0 or 1.</p><p>A <b>qubit</b> is the quantum version. When you read it, you still get 0 or 1. Before you read it, it can be prepared so that either result is possible, with odds you control. That in-between condition is called <b>superposition</b>.</p><p>Qubits can also be linked so that their results are tied together however far apart they are. That is <b>entanglement</b>.</p>`},
  {h:'Where the speed comes from',html:`<p>A quantum program arranges things so that wrong answers cancel out and right answers reinforce, a bit like waves in water. When you finally read the qubits, the right answer is the likely one.</p><p>That trick only exists for certain problems. For email, spreadsheets, video and most AI, a quantum computer offers nothing.</p>`},
  {h:'The problems that fit',html:`<ul><li><b>Simulating nature.</b> Molecules and materials follow quantum rules, so a quantum machine models them directly. Drug discovery, batteries, fertilizer chemistry.</li><li><b>Some optimization.</b> Finding good arrangements among huge numbers of options, such as routes or portfolios. The size of the advantage here is still debated.</li><li><b>Breaking today's public-key cryptography.</b> This one is proven mathematics waiting for a large enough machine. The next lesson covers it.</li></ul>`},
  {h:'Try it',html:`<p>The <a href="#qubit">Qubit sandbox</a> lets you prepare one simulated qubit and read it many times. Set it to "Split" and measure 16 times, then 4,096 times. You will see the core fact of quantum computing: each read is random, and the pattern over many reads is exact.</p>`}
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
 why:'Quantum news arrives weekly, each item described as a breakthrough. The fluency buyers want is someone who can say what a result means and what it does not.',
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
 why:'Nobody can migrate what they have not listed. This inventory is the deliverable boards and auditors are starting to ask for, and it is operations work more than engineering.',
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
 sources:['qubitreport','ir8547','csa'],terms:['PQC','Public-key cryptography','Harvest now, decrypt later','Digital signature']}
]
