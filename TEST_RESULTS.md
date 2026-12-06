# Test results

Local run proof for the Vibe Check entry, Node v24.22.1, zero errors.

## Commands

```sh
MAKEFUN_OUTPUT_DIR=/tmp/vibe-out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/vibe-out2 node main.ts
cmp /tmp/vibe-out1/entry.txt /tmp/vibe-out2/entry.txt
```

## Output

```text
Wrote 108 characters to /tmp/vibe-out1/entry.txt
Wrote 108 characters to /tmp/vibe-out2/entry.txt
CMP-IDENTICAL
644 108 /tmp/vibe-out1/entry.txt
644 108 /tmp/vibe-out2/entry.txt
Feudal codebase: six services require empty.php; deleting the blank file stops billing, so it collects rent.
chars 108 bytes 108
one_sentence_no_break True
7de9570b2f671050fc458d68c1242a040ca7760790ef703abfbbb9919b50748e  /tmp/vibe-out1/entry.txt
7de9570b2f671050fc458d68c1242a040ca7760790ef703abfbbb9919b50748e  /tmp/vibe-out2/entry.txt
```

## Gate check (competition.yaml)

- `/output/entry.txt` is UTF-8 text: yes, pure ASCII, 108 bytes.
- 1 to 199 characters: 108 characters.
- Not only whitespace: no, trimmed single line.
- One sentence: yes — single terminal period, no ". " sentence
  break; the period in `empty.php` is part of the filename.
- Deterministic: two runs byte-identical (`cmp` clean, same sha256).
- World-readable: mode 644 on both outputs (chmod 0644 before the
  atomic rename, so a grader running as another user can read it).

Kit verification: `competition.yaml` sha256
`478cde63059cdcfcb3f7d46bb7f2a76b7ba889d368b8cb604a467991fed10218`
and `cli/makefun.mjs` sha256
`57404e140556ab6b47d686352a450c6abe7947ff4b0c16bea21e458e67351474`,
both matching the values supplied for this bounty.
