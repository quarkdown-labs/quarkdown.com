# Page margin content

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.pagemargin`** function displays content on each page, in a fixed position along its [margins](page-format.md#content-area). Common uses are headers, footers, and [page numbers](page-counter.md).

- In `paged` documents, each page has dedicated margin areas:

  <img src="media/margin-areas@-2132424098.png" alt="Paged margin areas" height="600.0px" />

  > Credits: [Paged.js](https://pagedjs.org/documentation/7-generated-content-in-margin-boxes/#margin-boxes-of-a-page)

- 

- In `plain` and `slides` documents, there are no dedicated areas, so margin content may overlap the main content.

- 

- In `plain` documents, which have no pages, margin content is displayed once, in a fixed position that is not affected by scrolling.

- 

- In `docs` documents, margin content fills the header, sidebars, and footer. See [*Document types*](document-types.md).

The function accepts a `position` and a body argument `content`:

| Parameter | Description | Accepts |
| --- | --- | --- |
| `position` | Page area to target. | `topleftcorner`, `topleft`, `topcenter`, `topright`, `toprightcorner`, `righttop`, `rightmiddle`, `rightbottom`, `bottomrightcorner`, `bottomright`, `bottomcenter`, `bottomleft`, `bottomleftcorner`, `leftbottom`, `leftmiddle`, `lefttop`, *`topoutsidecorner`, `topoutside`, `topinsidecorner`, `topinside`, `bottomoutsidecorner`, `bottomoutside`, `bottominsidecorner`, `bottominside`* |
| `content` | Element to display. | [Block content](markdown-content.md#block-content) |

> **Example 1**
> 
> ```markdown
> .pagemargin {topright}
>     **This** is a margin content.
> ```
> 
> ![Fixed positions](media/fixed-positions@-1167791316.png)

## Scoped margins

In `paged` and `slides` documents, margin content appears from the page where it is declared onward. This allows for different margin content in different parts of the document.

> **Example 2**
> 
> ```markdown
> .pagemargin {topcenter}
>     On all pages
> 
> ## First page
> 
> ## Second page
> 
> .pagemargin {topleft}
>     From second page
> 
> ## Third page
> ```
> 
> ![Scoped page margins](media/scoped-margins@1377500765.png)

Declaring margin content again for the same position replaces it from that point onward.

> **Example 3**
> 
> ```markdown
> ...
> 
> ## Third page
> 
> .pagemargin {topcenter}
>     From third page
> ```
> 
> ![Scoped page margins](media/scoped-overwrite@1544361687.png)

## Mirror positions

Along with fixed positions such as `topright` or `bottomleft`, Quarkdown also supports *mirror positions*, which alternate between left pages (even numbers) and right pages (odd numbers), as in printed books.

Mirror positions are marked in italics in the table above. `outside` refers to the edge away from the binding, and `inside` to the edge near the binding:

> **Example 4**
> 
> ```markdown
> .pagemargin {topoutside}
>     **This** is a margin content.
> ```
> 
> ![Mirror positions](media/mirror-positions@-1351042487.png)

## Footer

Most layout themes treat the `bottomcenter` margin as the document footer, and style it differently: for instance, multiple blocks may be displayed in a row. Footers are particularly common in `slides` documents.

The **`.footer`** function is a shorthand for `.pagemargin {bottomcenter}`.

> **Example 5**
> 
> ```markdown
> .theme {beaver} layout:{beamer}
> 
> .footer
>     .docauthor
> 
>     **.docname**
> 
>     [GitHub](https://github.com/iamgio/quarkdown)
> ```
> 
> ![Page footer](media/footer@-778430230.png)

## Page counter

A page margin can host a page counter. See [Page counter](page-counter.md) for more information.