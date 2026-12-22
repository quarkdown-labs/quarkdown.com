# Box

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.box`**  function displays content in a highlighted box, with an optional title. Boxes are useful for tips, warnings, and side notes.

> **Example 1**
> 
> ```markdown
> .box {Box title}
>     Welcome to the **Quarkdown wiki**!
>     Here you'll learn how to get started with your first document.
> ```
> 
> > **Box title**
> > 
> > Welcome to the **Quarkdown wiki**!
> > Here you’ll learn how to get started with your first document.

You can omit the title:

> **Example 2**
> 
> ```markdown
> .box
>     Welcome to the **Quarkdown wiki**!
>     Here you'll learn how to get started with your first document.
> ```
> 
> > Welcome to the **Quarkdown wiki**!
> > Here you’ll learn how to get started with your first document.

## Box types

The `type` parameter sets the kind of box, which determines its colors. It defaults to `callout`. The available types are:

- `callout`
- `tip`
- `note`
- `warning`
- `error`

> **Example 3**
> 
> ```markdown
> .box {Box title} type:{tip}
>     This is a tip box!
> 
> .box {Box title} type:{note}
>     This is a note box!
> 
> .box {Box title} type:{warning}
>     This is a warning box!
> ```
> 
> > **Box title**
> > 
> > This is a tip box!
> 
> > **Box title**
> > 
> > This is a note box!
> 
> > **Box title**
> > 
> > This is a warning box!

## Automatic localization

If you omit the title of a typed box, and the document language is set via [`.doclang`](document-metadata.md) and supported, the title is the name of the type in that language, such as *Warning*.

> **Example 4**
> 
> ```markdown
> .box type:{tip}
>     This is a tip box!
> 
> .box type:{note}
>     This is a note box!
> 
> .box type:{warning}
>     This is a warning box!
> ```
> 
> > **Tip**
> > 
> > This is a tip box!
> 
> > **Note**
> > 
> > This is a note box!
> 
> > **Warning**
> > 
> > This is a warning box!

## Custom colors

The `background` and `foreground` parameters override the colors of the box, and `padding` sets the space around its content.

> **Example 5**
> 
> ```markdown
> .box {Box title} background:{lavender} foreground:{indigo}
>     This box has custom colors.
> ```
> 
> > **Box title**
> > 
> > This box has custom colors.

> [Typed quotes](quote-types.md) are a lighter way to display alerts, directly in Markdown.