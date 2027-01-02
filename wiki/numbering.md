# Numbering

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.numbering`** function sets how elements of the document are numbered, such as `1.2` for a section, or `Figure 3` for an image. The following elements can be numbered:

- Headings and [table of contents](table-of-contents.md) entries
- [Figures](figure.md)
- Tables
- [Equations](tex-formulae.md)
- Code blocks
- [Footnotes](footnotes.md)
- Custom elements (`.numbered`)

The configuration is a [dictionary](dictionary.md): a list of `kind: format` items. The following snippet shows all built-in kinds, each of which is optional:

```yaml
.numbering
  - headings: <format>
  - figures: <format>
  - tables: <format>
  - equations: <format>
  - code: <format>
  - footnotes: <format>
```

Each format is either `none`, which disables numbering for that kind, or a sequence of characters, each being either a counter or a fixed symbol:

- `1` for decimal (`1, 2, 3, ...`)
- `a` for lowercase latin alphabet (`a, b, c, ...`)
- `A` for uppercase latin alphabet (`A, B, C, ...`)
- `i` for lowercase roman numerals (`i, ii, iii, ...`)
- `I` for uppercase roman numerals (`I, II, III, ...`)
- A backslash (`\`) escapes the next character, treating it as a fixed symbol. For example, `\1` produces a literal `1` instead of a decimal counter.
- Any other character is a fixed symbol.

Each counter in a format refers to a level: in `1.A.a`, `1` counts `#` headings, `A` counts `##` headings, and `a` counts `###` headings.
For figures, tables, and other elements, the last counter counts the element itself, while the preceding ones refer to the headings it is under: `1.1` reads as *chapter.figure*.

## Default formats

If `.numbering` is not called, the following formats are used, depending on the document type:

- For `paged` documents:

  - `1.1.1` for headings
  - `1.1` for figures and tables
  - `(1)` for equations
  - `1` for footnotes

- 

- For `plain` documents:

  - `(1)` for equations
  - `1` for footnotes

- 

- For `slides` and `docs` documents:

  - `1` for footnotes

To turn off all numbering, including the defaults, call **`.nonumbering`**.

## Merging configurations

By default, `.numbering` only changes the formats it specifies, and keeps the others, including the defaults of the document type.

To turn off numbering for all kinds that are not specified, pass `merge:{no}`:

```yaml
.numbering merge:{no}
    - figures: 1.1
```

## Headings

> **Example 1**
> 
> ```markdown
> .numbering
>     - headings: 1.A.a
> 
> # Title    <!--   1   -->
> ## Title   <!--  1.A  -->
> ### Title  <!-- 1.A.a -->
> ### Title  <!-- 1.A.b -->
> #### Title <!-- None  -->
> ## Title   <!--  1.B  -->
> # Title    <!--   2   -->
> ## Title   <!--  2.A  -->
> ```
> 
> <img src="media/headings-latex@787723451.png" alt="Latex theme numbering" width="550.0px" />
> 
> <img src="media/toc-latex@319211674.png" alt="Latex theme table of contents" width="550.0px" />

### Excluding headings from numbering

To prevent a heading from being numbered, you can either:

- Use a [decorative heading](headings.md#decorative-headings) (`#!`, `##!`, etc.), which also excludes the heading from the [table of contents](table-of-contents.md).
- Use the [`.heading`](headings.md) function with `numbered:{no}`, which lets you decide separately whether the heading appears in the table of contents.

## Figures

[Figures](figure.md) are numbered only if they have a **caption**, which may also be empty.

> **Example 2**
> 
> ````markdown
> ```markdown
> .numbering
>     - headings: 1.A.a
>     - figures: 1.1
> 
> # Title
> 
> ![Logo](quarkdown-icon.svg "The Quarkdown icon.")
> 
> ## Title
> 
> ![Logo](quarkdown-icon.svg "")
> 
> # Title
> 
> ![Logo](quarkdown-icon.svg "")
> ```
> ````
> 
> <img src="media/figures-nested-format@1992823000.png" alt="Figure numbering with format 1.1" width="600.0px" />

## Tables

> **Example 3**
> 
> ```markdown
> .numbering
>     - headings: 1.A.a
>     - tables: 1.1
> 
> # Title
> 
> |           | Age | Favorite food |
> |-----------|-----|---------------|
> | **Anne**  | 24  | Hamburger     |
> | **Lucas** | 19  | Pizza         |
> | **Joe**   | 32  | Sushi         |
> "Study results."
> 
> ## Title
> 
> |           | Age | Favorite food |
> |-----------|-----|---------------|
> | **Anne**  | 24  | Hamburger     |
> | **Lucas** | 19  | Pizza         |
> | **Joe**   | 32  | Sushi         |
> 
> # Title
> 
> |           | Age | Favorite food |
> |-----------|-----|---------------|
> | **Anne**  | 24  | Hamburger     |
> | **Lucas** | 19  | Pizza         |
> | **Joe**   | 32  | Sushi         |
> ```
> 
> <img src="media/tables@-338544340.png" alt="Table numbering" width="600.0px" />

## Equations

[Math blocks](tex-formulae.md) (equations) are numbered only if they have a [cross-reference ID](cross-references.md).

> **Example 4**
> 
> ```markdown
> .numbering
>     - equations: (1)
> 
> $ E = mc^2 $ {#energy}
> 
> $ F = ma $ {#force}
> ```
> 
> <img src="media/equations@-1919356928.png" alt="Equation numbering" width="600.0px" />

To number an equation without referencing it anywhere, use `_` as its ID:

> **Example 5**
> 
> ```markdown
> $ E = mc^2 $ {#_}
> 
> $ F = ma $ {#_}
> ```

## Code blocks

> **Example 6**
> 
> ````markdown
> .numbering
>     - code: 1
> 
> ```python
> def hello():
>     print("Hello, world!")
> ```
> 
> ```kotlin
> fun main() {
>     println("Hello, world!")
> }
> ```
> ````
> 
> <img src="media/equations@-1919356928.png" alt="Code blocks" width="600.0px" />

## Footnotes

[Footnotes](footnotes.md) are numbered with a single counter across the whole document: only the first symbol of the format is used, and the rest is ignored.

If not specified, footnotes are numbered with `1` (decimal).

> **Example 7**
> 
> ```markdown
> .numbering
>     - footnotes: i
> 
> Here is a footnote reference[^: First], and another one[^: Second].
> ```
> 
> ![Footnote numbering](media/footnotes-roman@-1921367772.png)

## Custom numbered elements

Besides the built-in kinds, any content can be numbered by wrapping it in a `.numbered` block, for instance to number theorems or exercises.

The function accepts two arguments:

1. A key, which identifies the kind of element. Elements with the same key share the same counter.
2. A [lambda](lambda.md) body, which receives the formatted number as its parameter.

```markdown
.numbered {greetings}
    number:
    **Hello!** This block has the number **.number**
```

On its own, the previous block displays an empty number, because the numbering format for `greetings` must be set via `.numbering`:

```yaml
.numbering
    ...
    - greetings: 1.a
```

A numbered block can also be cross-referenced. See [*Cross-references*](cross-references.md#custom-numbered-elements) for details.

Full example:

> **Example 8**
> 
> ```markdown
> .numbering
>     - headings: 1.1
>     - greetings: 1.a
> 
> # Title 1
> 
> .numbered {greetings}
>     number:
>     **Hello!** This block has the number **.number**
> 
> .numbered {greetings}
>     number:
>     **Hey!** This has instead the number **.number**
> 
> # Title 2
> 
> .numbered {greetings}
>     number:
>     **Hi!** Here we have the number **.number**
> ```
> 
> <img src="media/custom-numbered@-1442262013.png" alt="Custom numbering" width="600.0px" />

## Localization

If [`.doclang`](document-metadata.md) is set to a supported language, captions display the name of the element in that language: for instance, *Figure* and *Table* in English, *Figura* and *Tabella* in Italian.