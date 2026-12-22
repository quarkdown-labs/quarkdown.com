# Decorative headings

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

A *decorative* heading is not numbered and does not appear in the [table of contents](table-of-contents.md). It is useful for titles, such as the document title on a cover page.
To make a heading decorative, append `!` to its `#` signs: `#!`, `##!`, `###!`, and so on.

> **Example 1**
> 
> ````markdown
> ```markdown
> .center
>     #! My document
> 
> ## Introduction
> 
> .loremipsum
> ```
> ````
> 
> ![Decorative heading](media/decorative-heading@-1465650575.png)

> A decorative heading is equivalent to the following [`.heading`](headings.md) call, which also lets you choose each behavior separately:
> 
> ```markdown
> .heading {My decorative heading} depth:{2} numbered:{no} indexed:{no} breakpage:{no}
> ```