# Element styling properties

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Several functions, such as [`.container`](container.md), the [stack functions](stacks.md), and [primitives](primitives.md) like [`.heading`](headings.md), share a common set of styling parameters to customize the colors, spacing, borders, and text of the element they produce.
The parameters available for each function are listed in its documentation.

## Parameters

| Parameter | Description | Accepts | Default |
| --- | --- | --- | --- |
| `foreground` | Text color. | [`Color`](color.md) | Theme’s default |
| `background` | Background color. | [`Color`](color.md) | None |
| `border` | Border color. | [`Color`](color.md) | Theme’s default if `borderwidth` is set, none otherwise |
| `borderwidth` | Border thickness. | [`Sizes`](sizes.md) | A default width if `border` is set, none otherwise |
| `borderstyle` | Border type. | `normal`, `dashed`, `dotted`, `double` | `normal` if `border` or `borderwidth` is set, none otherwise |
| `margin` | Whitespace outside the element. | [`Sizes`](sizes.md) | None |
| `padding` | Whitespace between the border and the content. | [`Sizes`](sizes.md) | None |
| `radius` | Roundness of the corners. | [`Sizes`](sizes.md) | None |
| `alignment` | Horizontal alignment of the content. | `start`, `center`, `end` | Parent’s alignment |
| `textalignment` | Text alignment. | `start`, `center`, `end`, `justify` | Follows `alignment` if set |
| `fontsize`, `fontweight`, `fontstyle`, `fontvariant`, `textdecoration`, `textcase` | Text transformation. See [Advanced text formatting](text.md) for the accepted values. |  | None |

## Example

> **Example 1**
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