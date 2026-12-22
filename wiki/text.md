# Text

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.text`** function formats a piece of text in ways that Markdown syntax does not allow, such as changing its size or color.

| Parameter | Accepts |
| --- | --- |
| **`text`** (mandatory) | Inline content. |
| **`size`** | `tiny` (50%), `small` (75%), `normal` (100%), `medium` (125%), `large` (150%), `larger` (200%), `huge` (300%) |
| **`weight`** | `normal`, `bold` |
| **`style`** | `normal`, `italic` |
| **`decoration`** | `underline`, `overline`, `underoverline`, `strikethrough`, `all` |
| **`case`** | `uppercase`, `lowercase`, `capitalize` |
| **`variant`** | `normal`, `smallcaps` |
| **`script`** | `sub` (subscript), `sup` (superscript) |
| **`color`** | Text [color](color.md). |
| **`url`** | URL to link to. If set, the text becomes a link. If set to an empty value, `url:{}`, the text itself is used as the URL. If omitted, the text is not a link. |
| **`classname`** | CSS class, for custom styling via [CSS](css.md). |

> **Example 1**
> 
> ```markdown
> ##! A demo of .text {Quarkdown} variant:{smallcaps}
> 
> The .text {quick brown fox} size:{large} decoration:{underoverline} jumps over the lazy dog.
> ```
> 
> ## A demo of Quarkdown
> 
> The quick brown fox jumps over the lazy dog.