# Persistent headings

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.lastheading depth:{depth}`**  function displays the text of the last heading of a given depth, up to the current page or slide.

Combined with [page margin content](page-margin-content.md), it displays the current chapter or section name on each page, as is common in books.

> `depth` refers to the heading level: `1` for `#`, `2` for `##`, and so on.

> **Example 1**
> 
> ```markdown
> .pagemargin {topcenter}
>     *.lastheading depth:{1}*
> 
> # Chapter 1
> 
> .repeat {10}
>     .loremipsum
> ```
> 
> ![Persistent heading](media/result@-1534694174.png)

A heading of a lower depth clears the last heading of a higher depth, so that a section name of a previous chapter does not carry over to the next chapter.

> **Example 2**
> 
> In the following example, the depth-2 persistent heading appears when on a depth-2 section (page 2), but resets when entering a depth-1 section (page 3).
> 
> ```markdown
> .pagemargin {topleft}
>     *.lastheading depth:{1}*
> 
> .pagemargin {topright}
>     *.lastheading depth:{2}*
> 
> # Chapter 1
> 
> .repeat {6}
>     .loremipsum
> 
> ## Subsection
> 
> .loremipsum
> 
> # Chapter 2
> 
> .repeat {2}
>     .loremipsum
> ```
> 
> ![Reset](media/reset@-917650518.png)