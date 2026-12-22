# Line breaks

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

In Markdown, a single line break within a paragraph is ignored: the two lines are joined. To actually break the line, end it with two or more spaces:

> In the following snippet, a whitespace character is represented by `␣` for clarity.

```markdown
First line␣␣
Second line
```

Trailing spaces, however, are invisible and easy to miss, and some text editors remove them automatically.

> Some Markdown users write `<br>` HTML tags instead. Quarkdown, however, [discourages raw HTML](html.md), which only works in HTML output.

Quarkdown provides the **`.br`** function as a visible alternative:

> **Example 1**
> 
> ```markdown
> First line .br
> Second line
> ```
> 
> First line   
> 
> Second line

> **Example 2**
> 
> A newline after the function call is not mandatory.
> 
> ```markdown
> First line .br Second line
> ```
> 
> First line   
>  Second line

Both approaches produce the same result, so choose the one you prefer.