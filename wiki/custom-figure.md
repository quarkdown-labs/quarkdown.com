# Custom figure

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.figure`** function displays any content as a [figure](figure.md), like standalone images. This means the content:

- is displayed as a standalone, centered block;
- can have a caption, via the `caption` parameter;
- is [numbered](numbering.md) along with the other figures, if it has a caption.

> **Example **
> 
> ```markdown
> .figure caption:{My caption.}
>     .container padding:{1cm} background:{teal}
>         Hello, world!
> ```
> 
> Hello, world!
> My caption.