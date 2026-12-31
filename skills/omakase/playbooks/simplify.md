# Simplify

For less code that does the same.

1. Write down what must stay: what users, other programs and saved data see.
2. Let tools find unused code first.
3. Read one whole part at a time. Look for: a second tool for the same job, the same decision in several places, an option with one value, a result nobody reads, a case that cannot happen, a wrapper that only passes on, code for later, guards against ourselves.
4. For each cut, answer: who calls it, who creates the value it handles, who would notice? "No test failed" is not an answer.
5. Cut one topic at a time.

**Proof:** compare old and new **by program**: the same inputs, all outputs next to each other, every difference explained. Then try input 10 and 100 times bigger; simpler code is sometimes much slower.
**Stop when** the next cut would only make lines denser or names shorter. The goal is easier code, not a number.
**Report:** lines removed, what is gone, and who could have needed it.
