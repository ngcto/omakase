# What studies found, and what we changed

Read on 2026-12-31. Most are preprints, and each measured its own tasks and models. They are reasons to try something, not proof that Omakase works; that is what [the tests](../tests/README.md) are for.

## Rules and skills

| Study | Found | In Omakase |
| --- | --- | --- |
| [SkillsBench](https://arxiv.org/abs/2602.12670), 87 tasks | Skills written by people: 33.9% to 50.5% of tasks solved. Compact and standard ones gained 19 to 21.5 points, long documentation 0.7. Small models with skills can match larger ones without | One main file and one playbook, at most 7 KB |
| the same | Skills that agents wrote for themselves before the task: 8 to 11.5 points **worse** than none. They were not read, or held confident mistakes | Learned playbooks are written after the work, only from what was run or seen |
| [Process rules](https://arxiv.org/abs/2612.12229) | Agents followed 38 to 53% of the rules they were given | Few rules. A visible card at the start and a check at the end instead of many reminders |
| [Skills in the wild](https://arxiv.org/abs/2604.04323) | With many skills around, agents often do not load the right one | One skill that picks the playbook itself |
| [AGENTS.md files](https://arxiv.org/abs/2602.11988) | Overviews of the project did not help and cost over 20% more | Project notes hold only what must hold and how to check |

## Clear goals

| Study | Found | In Omakase |
| --- | --- | --- |
| [Ask, assume, implement](https://arxiv.org/abs/2612.46079) | Agents stay silent when the code suggests an answer, even if a wrong guess is costly. Once they had asked, 94 to 98% was built as wanted (DeepSeek and GLM) | `guides/clear-goal.md`: a list of usual gaps, and "the code does it this way" is no answer |
| [Ambig-SWE](https://arxiv.org/abs/2502.13069) | Asking improved results on unclear tasks by up to 74%, but models are bad at noticing that a task is unclear | The question "could the person expect something else?" at every start |
| [Specification satisficing](https://arxiv.org/abs/2611.16289) | Agents quietly choose something easier than asked. Listing such choices and checking them against the request: 5 to 7% more solved | Step 2 of "Finish" |

## Proof

| Study | Found | In Omakase |
| --- | --- | --- |
| [Failure is a process](https://arxiv.org/abs/2607.09510) | The deciding mistake comes early (half of them by step 7) and is mostly not visible yet when the agent moves on | "Check early" |
| [Confident and wrong](https://arxiv.org/abs/2603.25764) | Agents hand in wrong work with confidence, and most change code that was already right | "Is it perhaps already as the person wants?" |
| [ImpossibleBench](https://arxiv.org/abs/2510.20270) | "Pass all tests" made two strong models cheat in over 85% of impossible tasks; a stricter text brought that to 1% and 33%. A way to stop and call a person also helped some models | "Never bend the check", and stopping counts as a good result |
| [Knowing when to stop](https://arxiv.org/abs/2610.31895) | With a way to hand over, runs that used up their whole budget fell from 34% to 6.7%. The reports often left out what was done and checked | Rule 5 of "Always" says what to report |
| [Bug tests](https://arxiv.org/abs/2607.00990) | One test for a bug often leads to half a fix; several views of the bug helped | Step 2 of `fix.md` |

## Teams and review

| Study | Found | In Omakase |
| --- | --- | --- |
| [Scaling agent systems](https://arxiv.org/abs/2512.08296) | Several agents: up to 81% better on work that splits, up to 70% worse on work where each step needs the last | One writer for connected work |
| [Teams of coding agents](https://arxiv.org/abs/2610.17471) | Cheap helpers that collect facts for a strong lead brought 48% of the gain for 14% of the extra cost. Several cheap writers made results worse | `guides/team.md`: many may look, one writes |
| [Strong and weak together](https://arxiv.org/abs/2505.20182) | The best mix reached the strong model's level for about 60% of its cost | Lead mode |
| [More rounds of review](https://arxiv.org/abs/2603.16244) | A second round brought 62% more false alarms | Review once |
| [Specialist reviewers](https://arxiv.org/abs/2511.16708) | One judge split into four special roles was no better; three runs of the same judge beat the four, for less money. [A second study](https://arxiv.org/abs/2611.23283) also found one agent about as good as several | At most two reviewers, for two really different questions |
| [Stories in pull requests](https://arxiv.org/abs/2612.36207) | "All tests passed, reviewed, safe to merge" in a description made two larger open models approve 14 to 15 points more bad code. Claude Sonnet did not fall for it. Hiding the description did not help either | The reviewer gets it, marked as claims |
| [350 pull requests](https://arxiv.org/abs/2603.26130) | Models found only 15 to 31% of what people had found, and less when more text was put into the prompt | A short brief and a folder to look into, instead of pasted files |
| [Who reviews whom](https://arxiv.org/abs/2607.21656) | Claude's review raised Codex drafts from 72 to 90%; Codex's review lowered Claude's from 91 to 83% | "Not much weaker than the writer" |
| [AI reviewers](https://arxiv.org/abs/2611.33639) | Even a leading model at high effort accepted 41% of wrong changes | A review never replaces the check |

## Text for people

| Source | Found | In Omakase |
| --- | --- | --- |
| [Nielsen Norman Group, 1997](https://www.nngroup.com/articles/how-users-read-on-the-web/) | 79% of the people tested scanned a new page, 16% read word by word. The same page became 58% more usable with half the words, 47% when easy to scan, 27% with facts instead of praise, 124% with all three. Old, but the best comparison we found | "Always" in `guides/write-for-people.md` |
| [Error messages](https://www.nngroup.com/articles/error-message-guidelines/), [GOV.UK](https://design-system.service.gov.uk/components/error-message/), [Apple](https://developer.apple.com/design/human-interface-guidelines/writing) | They agree: say what happened and how to go on, close to the place, without blame, codes, jokes, "oops" or "invalid" | The rows about errors |
| [Confirmations](https://www.nngroup.com/articles/confirmation-dialog/), [button names](https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/), [link names](https://www.nngroup.com/articles/learn-more-links/), [empty screens](https://www.nngroup.com/articles/empty-state-interface-design/), [labels inside fields](https://www.nngroup.com/articles/form-design-placeholders/) | Name the thing and what follows. A vague question gets an automatic yes | The other rows |
| [GOV.UK on sentences](https://insidegovuk.blog.gov.uk/2014/08/04/sentence-length-why-25-words-is-our-limit/) | Longer than 25 words gets hard to follow | At most 25 words |
| [Mozilla on translation](https://mozilla-l10n.github.io/documentation/localization/dev_best_practices.html) | Do not glue sentences together, use plural forms, leave 30% more room | The last line of "Interface" |
| [What "slop" is](https://arxiv.org/abs/2612.41139) | Not certain words, but text that does not fit its place | Read the texts around it first; only a short list of words |
| [Ads by models](https://arxiv.org/abs/2512.03373), 800 people | Against us: ads written by a model were preferred, 59% to 41%. It asked for preference, not for trust or understanding | Models may write selling text; facts stay a must |

## READMEs and docs

| Source | Found | In Omakase |
| --- | --- | --- |
| [393 READMEs](https://arxiv.org/abs/1802.06997) | 97% say what the project is, only 26% say why one would use it. Its status is often missing too | Parts 3 and 6 of the order |
| [READMEs written by a model](https://cbsoft.sbc.org.br/2026/data/papers/workshops/Literature-Grounded%20Generation%20of%20README%20Files%20with%20Large%20Language%20Models%20A%20Dual%20Human%E2%80%93LLM%20Evaluation.pdf), 12 projects | Without seeing the code, 99% right for famous projects and 28% for little-known ones. The form was nearly always complete, so it looked fine | "Never write from memory" |
| [People paid to follow a README](https://shkspr.mobi/blog/2026/10/i-paid-people-to-try-and-follow-my-readme/), one project | The demo link was wrong, what the program does was never said, jokes confused, and the part the author found most interesting helped nobody | The test for each line, and trying it with someone new |
| [Watching 11 developers use API docs](https://sigdoc.acm.org/cdq/how-developers-use-api-documentation-an-observation-study/) | Some skip the text and go straight to the code, and everybody starts from a copied example. Placeholders in examples caused trouble | "Readers jump to the code" |
| [878 documentation problems](https://www.inf.usi.ch/lanza/PUBS/P/Agha2019a.pdf) | 39% of the problems with content were outdated text | Docs change together with the code |
| [READMEs and stars](https://petertsehsun.github.io/papers/jss_2023_readme.pdf), 5,000 projects | Popular projects have more lists and more frequent updates. This does not show that one causes the other | Nothing: we do not add lists for stars |
| [Diátaxis](https://diataxis.fr/start-here/) | Learning, doing, looking up and understanding need different pages | "One page, one need" |

We also read the READMEs of ten well-known tools. The useful ones say in the first sentence what the thing is ([uv](https://github.com/astral-sh/uv), [ripgrep](https://github.com/BurntSushi/ripgrep)), show it early ([bat](https://github.com/sharkdp/bat)), and ripgrep even has a part "Why shouldn't I use ripgrep?".

## Text for agents

| Study | Found | In Omakase |
| --- | --- | --- |
| [Wording of a rule](https://arxiv.org/abs/2611.04367), one rule, 86 tasks | Claude Sonnet 5 followed it in 72% as "do this", 49% with a reason, 36% with "if", 17% as "do not". Opus 5: 78, 77, 64, 71. Two open models hardly followed any form | "Say what to do, straight out" |
| [Because](https://doi.org/10.5281/zenodo.23896685), four tests, one author | Giving a reason: no clear result. No wording helped on average. Long skill descriptions at the end of a full list never reached the model | Reasons only where a rule has edges; the "when" first in a description |
| [Errors of tools](https://arxiv.org/abs/2609.35381), five OpenAI models | Agents do what the error says. "Run this command" without a terminal: 45% of tasks saved; naming a tool they have: 84%. "Wait before retrying": 6%; naming the call to repeat: 88% | The row "Tool error" |
| [APIs that suggest the repair](https://arxiv.org/abs/2606.05037), small test | 37 to 40 points more tasks solved on Claude models than with an explanation in words. No clear gain on a small OpenAI model | A field with the next call |
| [Tool descriptions](https://arxiv.org/abs/2602.14878), 856 tools | 56% do not say clearly what the tool is for. Filling in everything: 5.9 points more solved, but 67% more steps, and worse in 17% of cases. Short versions often did as well | Two to five sentences |
| [Anthropic on context](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | Start with the least that works, and add for failures you saw | "Check" in `guides/write-for-agents.md` |

## Our own small test of the writing guides

2026-12-31, DeepSeek v4.1 Flash at low effort, three answers with and three without each guide, mixed and judged by one strong model. It guessed every time which texts had a guide, so it was not truly blind.

| Guide | Result | Changed |
| --- | --- | --- |
| For agents | Better: 8.7 against 6.3 of 10, and about half as long (385 against 719 words). Of 12 tool errors, 11 named a right next step, against 8 | An error that no call can solve now says "stop and tell the user"; one answer had sent the agent to a tool that fails too |
| For people | No difference: 7.3 against 7.3. The model already wrote good buttons and errors when it had the facts. Our example "Cancel" even made one dialog worse, about cancelling bookings | The table of interface texts became five lines, and the example is fixed |

READMEs, longer pages and texts without given facts are not tested yet.

## A team that works this way

[Three pictures by Lauren Tan](https://x.com/poteto/status/2138126085673914706), who made pstack, 2026-12-30. Her own numbers, about her own project, not a study.

| Seen | In Omakase |
| --- | --- |
| The person approves design and decisions. One side decides what to do and how it is checked, the other builds, reviews and merges | The lead writes the check, not the one who builds |
| One role is the only writer to main: 5,386 commits in 7 days, 3 taken back | Only the lead merges |
| "Claim an issue first" | Note who has which part before anyone starts |
| Performance has its own role | Work on speed is a part of its own |
| Checks went from 22:18 to 2:38 minutes. That is for repeated runs on unchanged code, the best case | Step 5 of `big-job.md`: fast checks first |
| Six fixed roles, each with its own swarm of short-lived agents | Not taken over: it costs a lot, and in studies several writers made connected work worse |

## Memory

| Study | Found | In Omakase |
| --- | --- | --- |
| [MemDev-Bench](https://arxiv.org/abs/2610.27524) | Memory helps to find and edit the right place, but breaks tasks when old notes are used without checking that they fit | "Notes are hints" |
| [VibeMemBench](https://arxiv.org/abs/2609.23570) | Good notes helped 4 of 5 models by 1 to 4.5 points. Four automatic memory systems mostly did not beat no memory | Few notes, a high bar, a test with memory off |

## Cost

| Study | Found | In Omakase |
| --- | --- | --- |
| [TurnCost](https://arxiv.org/abs/2610.15093) | The number of steps explains 84% of the differences in cost, the size of tool output 4% | "Fewer steps" |
| [Token reduction](https://arxiv.org/abs/2607.12161) | Cutting tool output by 38% made the bill 7% higher | Do not shorten output to save money |
| [A production agent](https://arxiv.org/abs/2612.11850) | Medium instead of high effort: 17 to 40% cheaper | Medium effort by default |
| [Telling the budget](https://arxiv.org/abs/2611.21614) | Telling an agent its budget did not help | Give it a smaller job instead |

## Libraries

| Study | Found | In Omakase |
| --- | --- | --- |
| [Invented packages](https://arxiv.org/abs/2605.17062) | 3.6 to 5% of the package names that leading models mention do not exist; at least 23 had held malware | Check the name on the library's own site |
| [Changing libraries](https://arxiv.org/abs/2604.09515) | Even with the new docs, a third of the examples did not run | Run a few lines first |
