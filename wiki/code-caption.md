# Code caption

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

To add a caption to a code block, write it on the opening fence, after the language, wrapped in double quotes, single quotes, or parentheses, like the caption of [figures](figure.md) and [tables](table-caption.md).

> **Example 1**
> 
> ````markdown
> ```python "Fibonacci function"
> def fibonacci(n):
>     if n <= 1:
>         return n
>     return fibonacci(n - 1) + fibonacci(n - 2)
> ```
> ````
> 
> ```python
> def fibonacci(n):
>     if n <= 1:
>         return n
>     return fibonacci(n - 1) + fibonacci(n - 2)
> ```
> Fibonacci function

> **Example 2**
> 
> ````markdown
> ``` "A block with no language"
> plain text
> ```
> ````
> 
> ```
> plain text
> ```
> A block with no language

Equivalently, via the [`.code`](code.md) function:

> **Example 3**
> 
> ```markdown
> .code lang:{python} caption:{Fibonacci function}
>     def fibonacci(n):
>         if n <= 1:
>             return n
>         return fibonacci(n - 1) + fibonacci(n - 2)
> ```
> 
> ```python
> def fibonacci(n):
>     if n <= 1:
>         return n
>     return fibonacci(n - 1) + fibonacci(n - 2)
> ```
> Fibonacci function

## Numbering

Code blocks can also be **numbered**, displaying a number alongside the caption. See [*Numbering*](numbering.md).