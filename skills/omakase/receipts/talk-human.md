# Talk human: write for people

For all text that a person reads: buttons, errors, product pages, reports. A README or docs: also `receipts/the-menu.md`. For text that an agent reads: `receipts/talk-robot.md`.

## Before you write

1. **Who reads it, where, and what do they want to do next?** Somebody with an error wants to get on. Somebody on a product page wants to know if it is for them.
2. **Read the texts around it.** Use the same word for the same thing, the same tone and the same capitals. The product's own voice wins over this guide.
3. **Collect the facts:** what it does, numbers, limits, names. Never make up a number, a customer, a quote or a feature. If a fact is missing, ask or leave it out.

## Always

- The most important thing first. People scan, they do not read.
- Words the reader would say aloud. No inside words: not "credential", when they see "account".
- One idea per sentence, at most 25 words. Then cut about half.
- Facts, not praise: "starts in 0.1 seconds", not "blazing fast".
- Say who does what: "Maki deletes logs after 30 days", not "logs are deleted".

## Interface

- **Error:** what happened and how to go on, next to where it happened: "This key has expired. Create a new one." In a field, only what to enter: "Use at least 8 characters".
- **Asking before a danger:** the exact thing, how many, and what follows: "Delete 3 keys? Apps that use them stop working." Both buttons say what happens: "Delete 3 keys" and "Keep them". "Cancel" is unclear when something is being cancelled.
- **Empty screen:** why it is empty and the first step. A search without results offers to clear the filter.
- **Setting:** what changes for the person when it is on, not how it works inside.
- **Field:** a label that stays; the example goes under it, not inside.
- First ask if the text can go: a better default or a clearer screen needs no explanation.
- Tell the truth about what follows. No guilt ("No, I like paying more"), no false hurry.
- Whole sentences in the code, with real plural forms, not pieces glued together. Other languages have another order and need about a third more room.

## Product pages

1. The first line says what it is and what the reader can do with it. Someone who has never heard of it understands it.
2. Then the proof: a number, an example, a screenshot. Then the one next step.
3. Name whom it is not for, and what it cannot do. That is what makes the rest believable.
4. **Swap test:** put a competitor's name in the sentence. If it is still true, it says nothing. Write what is only true here.
5. The first idea is what every model would write. For a headline, write five that really differ, and show the best two or three with a recommendation.

## Reports, pull requests

- Result first: what is different now, for whom. Each point once. Leave out your steps, checks that passed one by one, and praise.
- Say what you do not know and did not test.
- Limits: a report 15 lines; a pull request 40 (why, what changed, what a reviewer may not like, how it was checked); a comment in code one sentence that says why.

## Check

1. Look at it in its place, with the longest real name and on a small screen.
2. Delete the first sentence. Is anything lost? Do the same with every other one.
3. Read it aloud. Rewrite what nobody would say: "seamless", "unlock", "not just X, but Y", three nice words in a row, a last line that repeats the first.
4. When the person changes your text, look at what they changed: that is their taste (`receipts/the-usual.md`).
