# Container

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.container`**  function groups content into a single block, which can be sized and styled.
Inside it, the layout rules of its parent, such as those of a [row](stacks.md), no longer apply: content flows normally, as in the rest of the document.

## Layout reset

> **Example 1**
> 
> Imagine you want to create a row with two columns, each containing a heading and some text. The following approach does not work: as explained in [*Stacks*](stacks.md), each Markdown block is a separate element of the row, so the headings and texts are all placed side by side.
> 
> ```markdown
> <!-- WRONG! -->
> .row alignment:{center} gap:{1cm}
>     ##! Left
>     Text on left column.
> 
>     ##! Right
>     Text on right column.
> ```
> 
> ## Left
> 
> Text on left column.
> 
> ## Right
> 
> Text on right column.

> **Example 2**
> 
> You might then try using columns. This works, but it applies a layout you do not need: you only want to group the heading and the text together, in the normal flow of the document. This is exactly what a container does.
> 
> ```markdown
> <!-- Could be improved -->
> .row alignment:{center} gap:{1cm}
>     .column cross:{start}
>         ##! Left
>         Text on left column.
> 
>     .column cross:{start}
>         ##! Right
>         Text on right column.
> ```
> 
> ## Left
> 
> Text on left column.
> 
> ## Right
> 
> Text on right column.

> **Example 3**
> 
> The right way is to use containers. Each container is a single element of the row, and its content flows normally.
> 
> ```markdown
> <!-- Correct! -->
> .row alignment:{center} gap:{1cm}
>     .container
>         ##! Left
>         Text on left column.
> 
>     .container
>         ##! Right
>         Text on right column.
> ```
> 
> ## Left
> 
> Text on left column.
> 
> ## Right
> 
> Text on right column.

## Container-specific parameters

| Parameter | Description | Accepts | Default |
| --- | --- | --- | --- |
| `width` | Width of the container. | [`Size`](sizes.md) | Fits content |
| `height` | Height of the container. | [`Size`](sizes.md) | Fits content |
| `fullwidth` | Whether to take up the parent’s full width. Ignored if `width` is set. | [`Boolean`](boolean.md) | `no` |
| `float` | Side to [float](float.md) on, letting the following content wrap around it. | `start`, `end` | None |
| `fullspan` | Whether to span across all columns of a [multi-column layout](multi-column-layout.md). | [`Boolean`](boolean.md) | `no` |
| `classname` | CSS class, for custom styling via [CSS](css.md). | String | None |

## Styling

`.container` accepts all [element styling properties](element-styling-properties.md), for customizing colors, spacing, borders, and text appearance.

> **Example 4**
> 
> ```markdown
> .container fullwidth:{yes} borderstyle:{dashed} padding:{1cm} fontsize:{medium} fontstyle:{italic} fontvariant:{smallcaps}
>     This is a styled container. Fancy, isn't it?
> 
>     Quarkdown can truly give life to complex layouts with ease.
> ```
> 
> This is a styled container. Fancy, isn’t it?
> 
> Quarkdown can truly give life to complex layouts with ease.