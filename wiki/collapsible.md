# Collapsible

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.collapse`** function displays a block whose content can be shown or hidden by clicking its title.

The function requires an [inline](markdown-content.md#inline-content) title, which is always visible, and [block](markdown-content.md#block-content) content, which is shown when the block is expanded.

> **Example 1**
> 
> ```markdown
> .collapse {A _collapsible_ block. **Click me!**}
>     You found this hidden content.
> 
>     **Surprise!**
> ```
> 
> You found this hidden content.
> 
> **Surprise!**

The block is collapsed at first. To expand it at first instead, set `open:{yes}`.

> **Example 2**
> 
> ```markdown
> .collapse {A _collapsible_ block. **Click me!**} open:{yes}
>     Not so hidden content anymore!
> ```
> 
> Not so hidden content anymore!