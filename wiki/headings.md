# Headings

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.heading {content} depth:{depth}`**  function creates a heading, like `#`, `##`, and so on, with fine-grained control over its numbering, page breaks, presence in the table of contents, and cross-reference ID.

Since it is the [primitive](primitives.md) of Markdown headings, [extending it](element-styling.md) changes all headings in the document.

## Parameters

| Parameter | Description | Accepts | Default |
| --- | --- | --- | --- |
| `content` | Inline content of the heading. | Inline content | Required |
| `depth` | Depth of the heading: 1 for `#`, up to 6 for `######`. | Integer (1-6) | Required |
| `ref` | ID for [cross-referencing](cross-references.md). If unset, it is generated from the text. | String | Unset |
| `numbered` | Whether the heading is [numbered](numbering.md), according to the `.numbering` format. | Boolean | `yes` |
| `indexed` | Whether the heading appears in the [table of contents](table-of-contents.md) and navigation sidebar. | Boolean | `yes` |
| `breakpage` | Whether the heading can start a new page, following the [automatic page break](page-break.md#automatic-break) rules. | Boolean | `yes` |

## Basic usage

> **Example 1**
> 
> This is equivalent to `## My heading` in standard Markdown.
> 
> ```markdown
> .heading {My heading} depth:{2}
> ```
> 
> ## My heading

## Controlling numbering

You can create headings that are not tracked by the [numbering](numbering.md) system:

```markdown
.heading {Appendix} depth:{1} numbered:{no}
```

Unlike [decorative headings](decorative-headings.md) (`#!`), this approach lets you independently control whether the heading appears in the table of contents.

## Controlling table of contents indexing

By default, headings appear in the [table of contents](table-of-contents.md) and navigation sidebar. You can exclude a heading while still numbering it:

```markdown
.heading {Secret section} depth:{2} indexed:{no}
```

Conversely, you can include an unnumbered heading in the table of contents:

```markdown
.heading {Acknowledgments} depth:{1} numbered:{no} indexed:{yes}
```

## Disabling page breaks

Headings can start a new page, according to the [automatic page break](page-break.md#automatic-break) rules. You can prevent this for individual headings:

```markdown
.heading {Continued} depth:{1} breakpage:{no}
```

## Custom identifiers

You can assign a custom identifier for [cross-referencing](cross-references.md):

```markdown
.heading {Introduction} depth:{2} ref:{intro}
```

## Styling

`.heading` accepts every option described on [*Element styling properties*](element-styling-properties.md), for customizing colors, spacing, borders, and text appearance.

> **Example 2**
> 
> ```markdown
> .heading {Introduction} depth:{2} foreground:{teal} fontvariant:{smallcaps} indexed:{no}
> ```
> 
> ## Introduction

## Decorative headings

See also [Decorative headings](decorative-headings.md) for headings excluded from numbering and the table of contents.