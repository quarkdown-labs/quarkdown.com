# Stacks

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Stack functions arrange a group of elements next to each other. There are three of them:

- **`.row`**  places elements horizontally, from left to right.
- **`.column`**  places elements vertically, from top to bottom.
- **`.grid`**  places elements in a grid with a fixed number of columns, filling it row by row.

## Blocks

Each element of a stack is a Markdown *block*: a paragraph, a code block, a list, a quote, a figure, or another block function call.
Blocks are separated by blank lines.

> **Example 1**
> 
> ```markdown
> .row gap:{1cm}
>     A
> 
>     B
> 
>     C
> ```
> 
> A
> 
> B
> 
> C

> **Example 2**
> 
> Without blank lines, A, B, and C are part of the same paragraph, so the row has only one element:
> 
> ```markdown
> .row gap:{1cm}
>     A
>     B
>     C
> ```
> 
> A
> B
> C

> **Example 3**
> 
> ```markdown
> .row
>     ![](assets/icon.svg)
> 
>     ![](assets/icon.svg)
> ```
> 
> ![](media/icon@1362491462.svg)
> 
> ![](media/icon@1362491462.svg)

## Parameters

All stack functions accept the following optional arguments.
The *main axis* is the direction elements are placed in: horizontal for rows, vertical for columns. The *cross axis* is the other one.

| Parameter | Description | Accepts |
| --- | --- | --- |
| `alignment` | How elements are distributed along the main axis. `space*` values spread them out. | `start`, `center`, `end`, `spacebetween`, `spacearound`, `spaceevenly` |
| `cross` | How elements are aligned along the cross axis. `stretch` makes them fill it. | `start`, `center`, `end`, `stretch` |
| `gap` | Space between adjacent elements. | [`Size`](sizes.md) |
| `width` | Width of the stack. If unset, it fits its content. | [`Size`](sizes.md) |
| `height` | Height of the stack. If unset, it fits its content. | [`Size`](sizes.md) |

`.grid` also requires a `columns` argument, the number of columns.
Its optional `vgap` and `hgap` parameters set the vertical and horizontal spacing separately, overriding `gap`.
If the number of elements is not a multiple of `columns`, the last row is partially filled.

> **Example 4**
> 
> ```markdown
> .grid columns:{2} alignment:{spacearound}
>     A
> 
>     *B*
> 
>     **C**
> 
>     ***D***
> ```
> 
> A
> 
> *B*
> 
> **C**
> 
> ***D***

## Styling

Stack functions also accept the [element styling properties](element-styling-properties.md), to style the stack as a whole.

> **Example 5**
> 
> ```markdown
> .row gap:{1cm} background:{teal} foreground:{white} padding:{12px} radius:{8px}
>     A
> 
>     B
> 
>     C
> ```
> 
> A
> 
> B
> 
> C

## Composition

You can nest stack functions to create complex layouts:

> **Example 6**
> 
> ```markdown
> .row alignment:{spacearound}
>     .column
>         **Michael Scott**
> 
>         Dunder Mifflin Paper Company, Inc.
> 
>         [michaelscott@example.com](mailto:michaelscott@example.com)
> 
>     .column
>         **Forrest Gump**
> 
>         Bubba Gump Shrimp Co.
> 
>         [forrestgump@example.com](mailto:forrestgump@example.com)
> ```
> 
> **Michael Scott**
> 
> Dunder Mifflin Paper Company, Inc.
> 
> [michaelscott@example.com](mailto:michaelscott@example.com)
> 
> **Forrest Gump**
> 
> Bubba Gump Shrimp Co.
> 
> [forrestgump@example.com](mailto:forrestgump@example.com)