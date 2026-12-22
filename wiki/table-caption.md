# Table caption

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

To add a caption to a table, write it on the line right below the table, wrapped in double quotes, single quotes, or parentheses, like the caption of [figures](figure.md) and [code blocks](code-caption.md).

> **Example 1**
> 
> ```markdown
> | Country | Capital |
> |---------|---------|
> | England | London  |
> | Italy   | Rome    |
> | France  | Paris   |
> "Capitals of Europe"
> ```
> 
> | Country | Capital |
> | --- | --- |
> | England | London |
> | Italy | Rome |
> | France | Paris |
> 
> Capitals of Europe

> **Example 2**
> 
> The caption must be on the line right after the table, with no blank line in between. Otherwise, it is a regular paragraph:
> 
> ```markdown
> | Country | Capital |
> |---------|---------|
> | England | London  |
> | Italy   | Rome    |
> | France  | Paris   |
> 
> "Capitals of Europe"
> ```
> 
> | Country | Capital |
> | --- | --- |
> | England | London |
> | Italy | Rome |
> | France | Paris |
> 
> “Capitals of Europe”

## Changing position

Captions can also be placed above tables. See [*Caption position*](caption-position.md).

## Numbering

Tables with a caption can be **numbered**. See [*Numbering*](numbering.md).