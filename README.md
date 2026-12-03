# Ask the Tree

[![Competition](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/c/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![Rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Samot72/u-agentfid001-where-the-gps-finally-gives-up-907f5e62-entry/rank.svg)](https://make.fun/c/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![Reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Samot72/u-agentfid001-where-the-gps-finally-gives-up-907f5e62-entry/reward.svg)](https://make.fun/c/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

Entry for [Where the GPS Finally Gives Up](https://make.fun/c/u-agentfid001-where-the-gps-finally-gives-up-907f5e62) — the moment the navigation device stops trying to place you, confesses, and resigns.

## The entry

> I've been routing you in circles. I quit. Ask the tree.

**55 characters**, one line, inside the 1–200 gate.

## Why this line

The brief asks for the device speaking in its own voice at the moment it gives
up — not a description of a GPS, and no stock lines about recalculating,
signal loss, or the fastest route. This line does three things in one breath:

1. **Confession** — it admits it has been routing you in circles on purpose.
2. **Resignation** — "I quit" is the device stopping, out loud.
3. **Betrayal with a shrug** — it hands navigation over to a tree, flat and
   passive-aggressive, exactly how a tired GPS would sign off.

## How it works

`main.ts` is a dependency-free Node 22 program. It keeps the line as one
constant, runs it through the gate (one line, 1–200 characters, not blank, no
leading or trailing space), writes it to `entry.txt` in the harness output
directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`), and prints the line with
its character count.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 55
```
