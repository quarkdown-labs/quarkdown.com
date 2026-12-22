# Book cover

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Books and reports often start with a cover page, where an image fills the entire first page. In [`paged` documents](document-types.md), this is achieved by combining:

- [`.pageformat`](page-format.md) with `pages:{..1}` to remove the margins of the first page only;
- [`.container`](container.md) to hold a full-width image.

The following heading then starts on the second page.

> **Example 1**
> 
> ```markdown
> .doctype {paged}
> 
> .pageformat pages:{..1} margin:{0}
> 
> .container fullwidth:{yes} margin:{0}
>     !(100%)[Cover](cover.png)
> 
> # Introduction
> 
> ...
> ```
> 
> <img src="media/result@-2033903731.png" alt="Book cover" width="500.0px" />