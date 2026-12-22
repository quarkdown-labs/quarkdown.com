# CSS

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.css`**  function applies custom CSS styles to the document.
Styles apply to the whole document, regardless of where the function is called, and take priority over the theme’s styles.

> CSS styles only apply to HTML and HTML-PDF documents. They have no effect on other output formats.
> 
> See the [HTML](html.md) page for more details on this topic.

```css
.css
    body {
        background-color: green;
    }
  
    h1 {
        color: pink;
    }
```

You can also load CSS styles from a file using the [`.read`](file-text-content.md) function:

```markdown
.css {.read {styles.css}}
```

> Function calls within the body of `.css` are not evaluated, since they would be ambiguous with CSS syntax, such as class selectors.
> For this reason, `.read` must be passed as an inline argument, as shown above.

## Custom classes

To style specific elements, assign them a CSS class via the `classname` parameter of [`.container`](container.md), for blocks, and [`.text`](text.md), for text.

> **Example 1**
> 
> ```markdown
> .container classname:{my-custom-class}
>     This is a block with a custom class.
> 
>     - Item 1
>     - Item 2
>     - Item 3
> 
> This is an .text {inline text} classname:{my-custom-class} with a custom class.
> 
> .css
>     .my-custom-class {
>         padding: 8px;
>         border-radius: 8px;
>         background: linear-gradient(to right, blue 0%, forestgreen 100%);
>     }
> ```
> 
> This is a block with a custom class.
> 
> - Item 1
> - Item 2
> - Item 3
> 
> This is an inline text with a custom class.

## Custom reusable elements

[Custom functions](declaring-functions.md) let you reuse elements with a custom class:

> **Example 2**
> 
> ```markdown
> .function {mytext}
>     content:
>     .text {.content} classname:{my-custom-class}
> 
> This is a .mytext {text} and here is .mytext {another}.
> ```
> 
> This is a text and here is another.

## Overriding properties

To change Quarkdown’s own styles, such as colors and spacing, we recommend the **`.cssproperties`**  function over raw CSS.

It takes a [dictionary](dictionary.md) of `name: value` items, where each name is a Quarkdown style property without its `--qd-` prefix.

The complete list of properties is in the [global theme source](https://github.com/iamgio/quarkdown/blob/main/quarkdown-html/src/main/scss/global.scss), as `--qd-*` variables. Unknown properties are ignored.

> **Example 3**
> 
> ```yaml
> .cssproperties
>     - background-color: green
>     - heading-color: pink
>     - block-margin: 12px
> ```

> **Why is this preferred over `.css`?**
> 
> Quarkdown’s themes are built on these properties. A single property, such as `heading-color`, can affect several elements, and may be applied differently depending on the document type.
> Functions like [`.pageformat`](page-format.md) and [`.paragraphstyle`](paragraph-style.md) work by setting them too.
> 
> Overriding a property, rather than writing CSS for each element, is therefore simpler, more consistent, and less likely to break with future versions of Quarkdown.