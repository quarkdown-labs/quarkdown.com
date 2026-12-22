# Footnotes

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Footnotes add side information to the text without cluttering it. Quarkdown supports two syntaxes: a compact one, which defines the footnote right where it is referenced, and the standard Markdown one.

## Compact footnotes

The compact `[^label: definition]` syntax defines a footnote right where it is referenced.

> **Example 1**
> 
> ```markdown
> This is a footnote reference[^first: This is the definition.],
> and another one[^second: This is another definition.].
> ```
> 
> ![Footnote](media/basic@63427604.png)

The label can be used to reference the same footnote again elsewhere:

> **Example 2**
> 
> ```markdown
> This is a footnote reference[^first: This is the definition],
> and another one[^first].
> ```
> 
> ![Footnote multi-reference](media/multi-reference@2052170987.png)

Definitions can include inline formatting.

> **Example 3**
> 
> ```markdown
> This is a footnote reference[^first: This is the **definition**.]
> ```
> 
> ![Footnote formatting](media/formatted@1335277510.png)

### Anonymous footnotes

If a footnote does not need to be referenced elsewhere, you can omit the label:

> **Example 4**
> 
> ```markdown
> This is a footnote reference[^: This is the definition.],
> and another one[^: This is another definition.].
> ```

## Standard footnotes

Quarkdown also supports the standard footnote syntax of GitHub Flavored Markdown.

It is more verbose, but keeps the definition separate from the text, which can make long footnotes easier to manage.

```markdown
This is a footnote reference[^1].

[^1]: This is the definition.
```

Inline formatting is also supported in the definition:

```markdown
[^1]: This is the **definition**.
```

Long definitions can span multiple lines. Indentation is not significant:

```markdown
[^1]: This is
      the definition.
```

When you have multiple footnotes, separate the definitions with at least one blank line:

```markdown
This is a footnote reference[^first], and another one[^second].

[^first]: This is the definition.

[^second]: This is another definition.
```

Multiple references to the same footnote label are allowed, and they all point to the same definition:

```markdown
This is a footnote reference[^first], and another one[^first].

[^first]: This is the definition.
```

The footnote label can be any string, and the definition can appear anywhere in the document:

```markdown
[^first]: This is the definition.

This is a footnote reference[^first], and another one[^second].

[^second]: This is another definition.
```

## Numbering

Footnotes are numbered by default with decimal numbers, starting from 1. To apply a different numbering style, such as Roman numerals, use the `.numbering` function. See [*Numbering*](numbering.md) for more information.

> **Example 5**
> 
> ```markdown
> .numbering
>     - footnotes: i
> ```
> 
> ![Footnote Roman numbering](media/roman-numbering@-1747306567.png)

Footnotes are numbered incrementally across the whole document, or [subdocument](subdocuments.md). Restarting the numbering on each page is not supported yet.

## Display

Where footnotes are displayed depends on the document type: at the bottom of the page in `paged` documents, and in the side margin in `plain` documents. See [*Document types*](document-types.md) for details.