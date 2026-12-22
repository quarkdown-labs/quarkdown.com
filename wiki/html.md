# HTML

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Standard Markdown lets you freely mix Markdown and HTML, since it is usually converted to HTML:

```markdown
**Hello** <em>world</em>!
```

Quarkdown, instead, aims to produce the same document regardless of the output format.
Besides HTML, and PDF, which is produced from HTML, it can also produce [Markdown and plain text](cli-options.md#output), and more formats may come in the future.
HTML code would only work in some of these formats, so Quarkdown does not support mixing it with Markdown.
Instead, it provides functions that cover the most common reasons to write HTML.

> **Example 1**
> 
> - A collapsible block in standard Markdown via HTML:
> 
>   ```html
>   <details>
>   <summary>Title of the collapsible block</summary>
>   Content of the collapsible block.
>   </details>
>   ```
> - The same in Quarkdown, using the [`.collapse`](collapsible.md) function:
> 
>   ```markdown
>   .collapse {Title of the collapsible block}
>       Content of the collapsible block.
>   ```

> **Example 2**
> 
> - A styled container in HTML:
> 
>   ```html
>   <div style="border: 1px solid black; padding: 8px;">
>       This is a styled container.
>   </div>
>   ```
> - The same in Quarkdown, using [`.container`](container.md):
> 
>   ```markdown
>   .container border:{black} borderwidth:{1} padding:{8}
>       This is a styled container.
>   ```

See the *Layout* section of this wiki for more.

## Inserting HTML

As a last resort, if what you need is not available otherwise, the **`.html`**  function inserts HTML code as-is into the output.

> **Example 3**
> 
> ```markdown
> **Hello** .html {<em>world</em>}!
> ```
> 
> **Hello** !

> **Example 4**
> 
> ```markdown
> .html
>     <div style="transform: scaleY(0.6);">
>         My HTML container
>     </div>
> ```

> - The HTML code is inserted without any check, so only insert code you trust.
> - Output formats that are not based on HTML, such as plain text, ignore it. PDF output supports it.
> - It requires the `native-content` [permission](cli-compiler.md#permissions), which is granted by default.

To apply custom styles, see [CSS](css.md).