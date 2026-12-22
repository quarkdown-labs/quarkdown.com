# Whitespace

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

You can add blank space anywhere via the **`.whitespace`** function  , which accepts optional `width` and `height` [Size](sizes.md#single-size-size) arguments.

- If you set neither argument, a single blank character is displayed, which is useful for adding blank lines.
- If you set at least one argument, an empty rectangle of that size is displayed. This works best within [stacks](stacks.md), and may have no visible effect elsewhere.

> **Example 1**
> 
> ```markdown
> Line 1
> 
> Line 2
> 
> .whitespace
> 
> Line 3
> ```
> 
> Line 1
> 
> Line 2
> 
> Line 3

> **Example 2**
> 
> ```markdown
> .row
>     A
> 
>     .whitespace width:{1cm}
> 
>     B
> 
>     .whitespace width:{2cm}
> 
>     C
> ```
> 
> A
> 
> B
> 
> C