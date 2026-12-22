# Multi-column layout

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The `columns` parameter of [**`.pageformat`**](page-format.md) splits the content of each page into multiple columns, like in a newspaper or a scientific paper.
Content flows from the bottom of one column to the top of the next.

> **Example 1**
> 
> ```markdown
> .pageformat columns:{2}
> ```
> 
> ![Example](media/two-columns@-1477509364.png)

## Full-span content

In a multi-column layout, headings of depth 1 to 3 span across all columns, while other elements stay within their column.
To make other content span across all columns, such as a wide image or table, wrap it in the **`.fullspan`** function.

> **Example 2**
> 
> ```markdown
> .fullspan
>     ![Image](robinson-crusoe.jpg)
> ```
> 
> ![Full-span example](media/fullspan@1576198849.png)