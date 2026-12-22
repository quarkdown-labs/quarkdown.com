# Caption position

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.captionposition`**  function sets whether captions are placed above or below the elements they describe.

This applies to:

- Figures

  - [Figure Markdown extension](figure.md)
  - [`.figure`](custom-figure.md)
  - [Mermaid diagrams](mermaid-diagrams.md) and derivatives such as [XY charts](xy-chart.md)
- Tables

  - [Table caption Markdown extension](table-caption.md)
  - [Tables from CSV](table-from-csv.md)
- Code blocks

  - [Code caption Markdown extension](code-caption.md)
  - [`.code`](code.md)

---

The first parameter, `default`, sets the position of all captions. The `figures`, `tables`, and `code` parameters override it for those kinds of elements.

Each parameter is optional and accepts `top` or `bottom`. Captions are at the bottom by default.

> **Example 1**
> 
> ```markdown
> .captionposition {bottom}
> 
> ![Sky](sky.jpg "A nice sky.")
> 
> | Name | Favorite food | Favorite beverage |
> |------|---------------|-------------------|
> | John | Chicken       | Orange juice      |
> | Jane | Pasta         | Iced tea          |
> | Joe  | Sushi         | Beer              |
> "Survey results."
> ```
> 
> ![Default: bottom](media/bottom@-2025363364.png)

> **Example 2**
> 
> ```markdown
> .captionposition {top}
> ```
> 
> ![Default: top](media/top@830046438.png)

> **Example 3**
> 
> ```markdown
> .captionposition {bottom} tables:{top}
> ```
> 
> ![Default: bottom, tables: top](media/bottom-tables-top@608810540.png)

> Photo credits: [Pixabay](https://www.pexels.com/photo/blue-skies-53594/)