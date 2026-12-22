# Table from CSV

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.csv {path}`**  function displays a table loaded from a CSV file. The first row of the file is the header row.

> The `path` parameter can be either absolute or relative to the location of the current file. Use a slash (`/`) as the path separator, regardless of the operating system.

Tables loaded from CSV can also be manipulated. See [*Table manipulation*](table-manipulation.md) for more information.

> **Example 1**
> 
> ```markdown
> .csv {assets/people.csv}
> ```
> 
> | Username | Birth year | Favorite food | Favorite drink |
> | --- | --- | --- | --- |
> | john | 1992 | Chicken | Orange juice |
> | iamgio | 2002 | Pasta | Iced tea |
> | daniel | 1986 | Sushi | Beer |

You can also provide a caption, and an ID for [cross-referencing](cross-references.md) via `ref`.

> **Example 2**
> 
> ```markdown
> .csv {assets/people.csv} caption:{People data.}
> ```
> 
> | Username | Birth year | Favorite food | Favorite drink |
> | --- | --- | --- | --- |
> | john | 1992 | Chicken | Orange juice |
> | iamgio | 2002 | Pasta | Iced tea |
> | daniel | 1986 | Sushi | Beer |
> 
> People data.

The `mode` parameter sets how cell content is read. By default, `plain` displays it as-is. With `markdown`, cells can contain formatting and function calls:

```markdown
Name,  Favorite drink, Age *(as of 2026)*
Alice, Coffee,         .subtract {2026} {1995}
Bob,   *Pepsi*,        .subtract {2026} {2001}
```

> **Example 3**
> 
> ```markdown
> .csv {assets/people2.csv} mode:{markdown}
> ```
> 
> | Name | Favorite drink | Age *(as of 2026)* |
> | --- | --- | --- |
> | Alice | Coffee | 31 |
> | Bob | *Pepsi* | 25 |