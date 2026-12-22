# Markdown content

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Many functions accept Markdown content as an argument, such as the body of a [box](box.md) or its title. There are two kinds of content: *block* and *inline*.

## Block content

Body arguments usually accept *block content*: one or more blocks, such as paragraphs, headings, code blocks, quotes, lists, and [block function calls](syntax-of-a-function-call.md#block-vs-inline-function-calls).

In other words, anything you can write in a document can also be written here.

```markdown
.center
    # My centered title

    This is a paragraph in a **centered** block!

    > This is a _blockquote_.
    >
    > It spans over multiple sub-paragraphs.

    <!-- A nested block function call -->
    .row
        ...
```

> See more: [`.center`](align.md), [`.row`](stacks.md)

## Inline content

*Inline content* is text with formatting, without blocks: bold, italics, code spans, links, images, [inline math](tex-formulae.md), [inline function calls](syntax-of-a-function-call.md#block-vs-inline-function-calls), and more.

```markdown
.box {My _box_ title}
    ...
```

> See more: [`.box`](box.md)

Block syntax has no effect in inline content. In the following example, `# My box` is displayed as text, since headings are blocks:

```markdown
.box {# My box}
    ...
```

Inline function calls are accepted:

```markdown
.box {3 + 2 is .sum {3} {2}}
    ...
```

> See more: [`.sum`](math.md)

In general, everything that can appear inside a paragraph can also go into an inline argument.