# Cross references

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

A cross-reference points to another part of the document, such as a section, figure, table, or equation, and is displayed as its label and number, such as *Figure 1.2*.
Unlike a hardcoded *Figure 1.2*, it stays correct as the document changes.

To create one, first assign an ID to the target element, usually via the `{#id}` syntax. Where to write it depends on the element, as the following sections show.
Then, reference it via the **`.ref {id}`** function, anywhere in the document, before or after the element.
If no element has the given ID, `[???]` is displayed.

> The target element must be [numbered](numbering.md) to display a number,
> and its label, such as *Figure*, is displayed in the [document language](localization.md), if supported.

### Sections

> **Example 1**
> 
> ```markdown
> Once you install Quarkdown, check out .ref {getting-started} for a quick guide.
> 
> ## Getting started {#getting-started}
> ```
> 
> ![Sections](media/section-reference@1006631027.png)

> In HTML output, the ID of a heading is also its anchor, so you can link to it via `[text](#getting-started)`.

### Figures

> **Example 2**
> 
> ```markdown
> The Quarkdown logo is shown in .ref {logo}.
> 
> ![Logo](icon.svg "The Quarkdown icon") {#logo}
> ```
> 
> ![Figures](media/figure-reference@-1362932470.png)

### Tables

> **Example 3**
> 
> ```markdown
> As shown in .ref {data}, coffee is the most popular beverage.
> 
> | Person  | Beverage |
> |---------|----------|
> | Alice   | Tea      |
> | Bob     | Coffee   |
> | Charlie | Coffee   |
> {#data}
> ```
> 
> ![Tables](media/table-reference@1027999146.png)

> **Example 4**
> 
> With a [caption](table-caption.md):
> 
> ```markdown
> | Person  | Beverage |
> |---------|----------|
> | Alice   | Tea      |
> | Bob     | Coffee   |
> | Charlie | Coffee   |
> "Beverage preferences" {#data}
> ```

### Equations

> **Example 5**
> 
> ```markdown
> Einstein's famous equation is shown in .ref {energy}.
> 
> $ E = mc^2 $ {#energy}
> ```
> 
> ![Equations](media/equation-reference@1602196706.png)

> **Example 6**
> 
> For multi-line equations:
> 
> ```markdown
> $$$ {#energy}
> E = mc^2
> $$$
> ```

> See [TeX Formulae](tex-formulae.md) for more information on writing equations in Quarkdown.

### Code blocks (listings)

> **Example 7**
> 
> ````markdown
> See the main function in .ref {main}.
> 
> ```kotlin {#main}
> fun main() {
>     println("Hello, World!")
> }
> ```
> ````
> 
> ![Code blocks](media/codeblock-reference@-372368904.png)

> **Example 8**
> 
> With a [caption](code-caption.md):
> 
> ````markdown
> ```kotlin "Hello World in Kotlin" {#main}
> fun main() {
>     println("Hello, World!")
> }
> ```
> ````

### Custom numbered elements

> The `.numbered` function is explained in detail in [Numbering](numbering.md#custom-numbered-elements).

> **Example 9**
> 
> ```markdown
> In Example .ref {my-example} you can see a custom numbered element.
> 
> .numbered {examples} ref:{my-example}
>     number:
>     **Example .number:** this is a custom numbered element.
> ```
> 
> ![Custom numbered elements](media/numbered-reference@2113859334.png)