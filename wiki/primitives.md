# Primitive functions

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

A primitive function produces the same element as a piece of Markdown syntax: for instance, `.heading` produces the same heading as `#`.
Primitives are useful in two ways:

- Called directly, they accept options that the Markdown syntax does not, such as colors.
- [Extended](extending-functions.md), they change every element of that kind in the document, including those written with Markdown syntax.

For example, extending `.heading` affects every `#`, `##`, and so on. Extending `.math` affects every `$ ... $` and `$$$ ... $$$`. See [*Element styling*](element-styling.md) for the full mechanism.

## Available primitives

- [**`.heading`**](headings.md)  backs `#`, `##`, … headings. Exposes explicit control over depth, numbering, page breaks, and cross-reference identifiers.

- 

- **`.paragraph`**  backs regular paragraphs.

- 

- **`.link`**  backs `[label](url "title")`.

- 

- **`.image`**  backs `![alt](url "title")`, with additional control over figure wrapping and [media storage](media-storage.md).

- 

- [**`.figure`**](figure.md)  backs the block that wraps an image or other content.

- 

- [**`.math`**](tex-formulae.md)  backs `$ ... $` and `$$$ ... $$$` formulas.

- 

- [**`.code`**](code.md)  backs fenced and indented code blocks.

- 

- [**`.pagebreak`**](page-break.md)  backs `<<<`. Can be extended to decorate every forced page break in the document.

- 

- **`.document`**  backs the root of the document. Extending it wraps the entire document and every [subdocument](subdocuments.md) it spawns, which is useful for shared [page margins](page-margin-content.md) or per-page metadata rules.