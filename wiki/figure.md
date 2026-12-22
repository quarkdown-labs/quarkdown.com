# Figure

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

A **figure** is an image displayed as a standalone block, centered horizontally, with an optional caption. Base Markdown has no such concept.
When an image is on its own, separated from other content by blank lines, Quarkdown automatically turns it into a figure. An image within text stays inline.

> **Example 1**
> 
> ```markdown
> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
> 
> ![Icon](assets/icon.svg)
> 
> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
> ```
> 
> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
> 
> ![Icon](media/icon@1362491462.svg)
> 
> Lorem ipsum dolor sit amet, consectetur adipiscing elit.

> The [image size](image-size.md) feature works on figures as well.

## Caption

If the image has a *title*, written after the URL and wrapped in double quotes, single quotes, or parentheses, it is displayed as the caption of the figure.

> **Example 2**
> 
> ```markdown
> ![Icon](assets/icon.svg "The Quarkdown icon.")
> ```
> 
> ![Icon](media/icon@1362491462.svg "The Quarkdown icon.")
> The Quarkdown icon.

> Figures can be **numbered**. See [Numbering](numbering.md) for more information.