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
| [Ask, assume, implement](https://arxiv.org/abs/2612.46079) | Agents stay silent when the code suggests an answer, even if a wrong guess is costly. Once they had asked, 94 to 98% was built as wanted (DeepSeek and GLM) | `clear-goal.md`: a list of usual gaps, and "the code does it this way" is no answer |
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
| [Teams of coding agents](https://arxiv.org/abs/2610.17471) | Cheap helpers that collect facts for a strong lead brought 48% of the gain for 14% of the extra cost. Several cheap writers made results worse | `team.md`: many may look, one writes |
| [Strong and weak together](https://arxiv.org/abs/2505.20182) | The best mix reached the strong model's level for about 60% of its cost | Lead mode |
| [More rounds of review](https://arxiv.org/abs/2603.16244) | A second round brought 62% more false alarms | Review once |
| [AI reviewers](https://arxiv.org/abs/2611.33639) | Even a leading model at high effort accepted 41% of wrong changes | A review never replaces the check |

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
