# Table manipulation

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Table manipulation functions  sort, filter, and compute values from any table, including Markdown tables and those [loaded from CSV](table-from-csv.md).
Each function takes the table as its body argument. All of them, except `.tablecolumns`, also take the position of a column, starting from 1.

> **Example 1**
> 
> ```markdown
> .tablesort {2} order:{descending}
>     .csv {assets/people.csv}
> ```
> 
> | Username | Birth year | Favorite food | Favorite drink |
> | --- | --- | --- | --- |
> | iamgio | 2002 | Pasta | Iced tea |
> | john | 1992 | Chicken | Orange juice |
> | daniel | 1986 | Sushi | Beer |

## Sort rows

The **`.tablesort`** function sorts the rows of a table by the values of a column. The header row stays at the top.

| Parameter | Description | Accepts |
| --- | --- | --- |
| `column` | Index of the column, starting from 1. | 1 to number of columns. |
| `order` | Sorting order. | `ascending` (default), `descending` |

> **Example 2**
> 
> ```markdown
> .tablesort {2} order:{descending}
>     | Name | Age | City |
>     |------|-----|------|
>     | John | 25  | NY   |
>     | Lisa | 32  | LA   |
>     | Mike | 19  | CHI  |
> ```
> 
> | Name | Age | City |
> | --- | --- | --- |
> | Lisa | 32 | LA |
> | John | 25 | NY |
> | Mike | 19 | CHI |

> **Example 3**
> 
> Sequences of digits within values are compared numerically, so `$3` comes before `$20`, unlike plain alphabetical sorting. Each sequence of digits is compared separately, not as part of a decimal number, so `$1.5` comes before `$1.25`, since `5` is lower than `25`:
> 
> ```markdown
> .tablesort {2}
>     |   Item   | Price |
>     |----------|-------|
>     | Pencil   | $1    |
>     | Eraser   | $0.50 |
>     | Backpack | $20   |
>     | Notebook | $3    |
> ```
> 
> | Item | Price |
> | --- | --- |
> | Eraser | \$0.50 |
> | Pencil | \$1 |
> | Notebook | \$3 |
> | Backpack | \$20 |

## Filter rows

The **`.tablefilter`** function keeps only the rows whose value in a given column satisfies a condition.

| Parameter | Description | Accepts |
| --- | --- | --- |
| `column` | Index of the column, starting from 1. | 1 to number of columns. |
| `filter` | Lambda that returns whether each row should be kept, with the value of its cell in the corresponding column as input. | [`Dynamic`](typing.md) → [`Boolean`](boolean.md) [lambda](lambda.md) |

> **Example 4**
> 
> ```markdown
> .tablefilter {2} {x: .x::isgreater {20}}
>     | Name | Age | City |
>     |------|-----|------|
>     | John | 25  | NY   |
>     | Lisa | 32  | LA   |
>     | Mike | 19  | CHI  |
> ```
> 
> | Name | Age | City |
> | --- | --- | --- |
> | John | 25 | NY |
> | Lisa | 32 | LA |

## Compute a value from a column

The **`.tablecompute`** function computes a value from the cells of a column, such as a total or an average, and displays it in a new row at the bottom of the table.

| Parameter | Description | Accepts |
| --- | --- | --- |
| `column` | Index of the column, starting from 1. | 1 to number of columns. |
| `compute` | Lambda that returns the computed value, with the collection of the cells in the column as input. | [`Iterable`](iterable.md) → [`Dynamic`](typing.md) [lambda](lambda.md) |

See [*Iterable*](iterable.md) to learn more about available operations on collections.

> **Example 5**
> 
> ```markdown
> .tablecompute {2} {x: .x::average::round}
>     | Name | Age | City |
>     |------|-----|------|
>     | John | 25  | NY   |
>     | Lisa | 32  | LA   |
>     | Mike | 19  | CHI  |
> ```
> 
> | Name | Age | City |
> | --- | --- | --- |
> | John | 25 | NY |
> | Lisa | 32 | LA |
> | Mike | 19 | CHI |
> |  | 25 |  |

## Composition

You can nest multiple table operations. They are applied from the innermost to the outermost:

> **Example 6**
> 
> ```markdown
> .tablecompute {2} {x: .x::average::round}
>     .tablesort {2}
>         | Name | Age | City |
>         |------|-----|------|
>         | John | 25  | NY   |
>         | Lisa | 32  | LA   |
>         | Mike | 19  | CHI  |
> ```
> 
> | Name | Age | City |
> | --- | --- | --- |
> | Mike | 19 | CHI |
> | John | 25 | NY |
> | Lisa | 32 | LA |
> |  | 25 |  |

## Retrieve columns

The **`.tablecolumn`** function retrieves the values of a column, excluding the header, as an [iterable](iterable.md).

| Parameter | Description | Accepts |
| --- | --- | --- |
| `column` | Index of the column, starting from 1. | 1 to number of columns. |

> **Example 7**
> 
> ```markdown
> .var {values}
>     .tablecolumn {2}
>         | Name | Age | City |
>         |------|-----|------|
>         | John | 25  | NY   |
>         | Lisa | 32  | LA   |
>         | Mike | 19  | CHI  |
> 
> .values::first
> ```
> 
> 25

## Bulk-retrieve columns

The **`.tablecolumns`** function retrieves all columns of a table at once, as an iterable of columns. This is more efficient than calling `.tablecolumn` for each column of the same table.

> **Example 8**
> 
> ```markdown
> .var {columns}
>     .tablecolumns
>         | Name | Age | City |
>         |------|-----|------|
>         | John | 25  | NY   |
>         | Lisa | 32  | LA   |
>         | Mike | 19  | CHI  |
> 
> .foreach {.columns}
>     col:
>     .col::first
> ```
> 
> John
> 
> 25
> 
> NY