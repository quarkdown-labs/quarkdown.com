# Table of contents

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

A table of contents lists the headings of your document as a nested list. Readers can click on any entry to jump directly to that section. You can see one right now in the right sidebar, or at the end of the page on mobile devices.

You can display a table of contents through the **`.tableofcontents`**  function.

## Basic usage

The function accepts the following optional parameters:

| Parameter | Description | Accepts | Default |
| --- | --- | --- | --- |
| `title` | Text of the heading above the table of contents. If empty, no heading is displayed. | Inline content | *Table of Contents*, in the language set via [`.doclang`](document-metadata.md), if supported |
| `maxdepth` | Maximum heading level to display. For example, `maxdepth:{2}` collects `#` and `##` headings, but not `###` or deeper. | Integer | `3` |

> **Example 1**
> 
> ```markdown
> .tableofcontents maxdepth:{2}
> 
> # A
> 
> ...
> 
> ## A.A
> 
> ...
> 
> ## A.B
> 
> ...
> 
> # B
> 
> ...
> 
> # C
> 
> ## C.A
> 
> ### C.A.A
> 
> ...
> ```
> 
> <img src="media/basic@1534834838.png" alt="Table of contents" width="550.0px" />

## Behavior by document type

The table of contents can be placed anywhere, and lists all headings, including those that come after it. It also adapts to the document type:

- In **`paged`** and **`slides`** documents, each entry also displays the corresponding page number.
- In **`slides`** documents, the table of contents has a constrained height and becomes vertically scrollable when content overflows.

## Theming

[Layout themes](themes.md) greatly influence the appearance of the table of contents.

> **Example 2**
> 
> <img src="media/minimal-theme@1323592839.png" alt="Table of contents with minimal theme" width="550.0px" />
> ‘minimal’ theme

## Ignoring specific headings

Sometimes you want certain headings to appear in your document but not in the table of contents. [Decorative headings](headings.md#decorative-headings) serve this purpose: they are not numbered and are excluded from the table of contents.

To mark a heading as decorative, append `!` to the last `#` sign:

```markdown
##! A decorative heading
```

## Custom numbering

Entries are numbered like the headings they refer to. To change the format, see [Numbering](numbering.md).

## Heading options

The heading that precedes the table of contents can be customized with the following parameters:

| Parameter | Description | Accepts | Default |
| --- | --- | --- | --- |
| `headingdepth` | Depth of the heading that precedes the table of contents. | Integer | Depends on document type (1 for most, 3 for `docs`) |
| `breakpage` | Whether the heading can start a new page, following the [automatic page break](page-break.md#automatic-break) rules. | Boolean | `yes` |
| `numberheading` | Whether the heading is [numbered](numbering.md) like other headings. | Boolean | `no` |
| `indexheading` | Whether the heading appears in the table of contents itself. It is numbered only if `numberheading` is set. | Boolean | `no` |

## Focusing entries

The `focus` parameter highlights the entry with the given text, and de-emphasizes the others, drawing attention to the current section.

> **Example 3**
> 
> Adding `focus:{A.B}` to the previous example highlights that entry:
> 
> ```markdown
> .tableofcontents maxdepth:{2} focus:{A.B}
> ```
> 
> <img src="media/focused@-262434259.png" alt="Table of contents with focus" width="550.0px" />

This feature is particularly useful in presentations, where you might want to show a mini table of contents at the beginning of each chapter to orient your audience.

### Using markers for chapter navigation

For slide presentations, you can combine `focus` with **markers** to create chapter navigation. The `.marker` function creates an invisible heading of depth 0, a level above `#`, which only appears in the table of contents.

Here is a practical pattern for chapter slides:

```markdown
.function {chapter}
    name:
    .tableofcontents maxdepth:{0} focus:{.name}
    .marker {.name}
```

You can then invoke it with `.chapter {My chapter}` at the start of each section. Setting `maxdepth:{0}` ensures only markers appear in the table of contents, creating a clean chapter-level overview rather than showing all headings.