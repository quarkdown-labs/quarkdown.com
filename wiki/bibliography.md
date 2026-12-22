# Bibliography

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Quarkdown can display a bibliography, and cite its entries, from a file in any of the following formats:

- [BibTeX](https://www.bibtex.org) (`.bib`)
- CSL JSON (`.json`)
- YAML (`.yaml`/`.yml`)
- EndNote (`.enl`)
- RIS (`.ris`)

To get started, call the **`.bibliography {file}`**  function where you want the bibliography to appear, usually at the end of the document. `file` is the path to your bibliography file, with extension. You can find some BibTeX examples [here](https://www.bibtex.com/e/entry-types/).

> **Example 1**
> 
> ```markdown
> .bibliography {bibliography/file.bib}
> ```
> 
> # References
> 
> [1] A. Einstein, “Zur Elektrodynamik bewegter Körper. (German) \[On the electrodynamics of moving bodies],” *Annalen der Physik*, vol. 322, Art. no. 10, 1905, doi: [http://dx.doi.org/10.1002/andp.19053221004](http://dx.doi.org/10.1002/andp.19053221004).
> [2] S. Hawking, *A Brief History of Time*. Bantam Books, 1988.
> [3] M. Goossens, F. Mittelbach, and A. Samarin, *The LaTeX Companion*. Reading, Massachusetts: Addison-Wesley, 1993.

## Citations

You can cite one or more entries from the bibliography using the **`.cite {key}`** function, anywhere in the document, even before the bibliography itself.

Consider the following BibTeX entries:

```text
@article{einstein,
  author = "Albert Einstein",
  ...
}

@book{hawking,
  author = "Stephen Hawking",
  ...
}
```

You can cite them using their keys. Multiple keys, separated by commas, produce a single combined citation label.
The format of the labels depends on the [citation style](#style). If a key does not exist in the bibliography, `[???]` is displayed.

> **Example 2**
> 
> ```markdown
> Einstein's publication .cite {einstein} in 1905 revolutionized the field of physics.
> Similarly, Hawking's book .cite {hawking} has had a profound impact
> on our understanding of cosmology and black holes.
> 
> These works .cite {einstein, hawking} are foundational to modern physics.
> ```
> 
> Einstein’s publication [1] in 1905 revolutionized the field of physics.
> Similarly, Hawking’s book [2] has had a profound impact
> on our understanding of cosmology and black holes.
> 
> These works [1], [2] are foundational to modern physics.

## Style

The optional `style` parameter sets how the bibliography and its citations are formatted.
It accepts the identifier of a [CSL](https://citationstyles.org) (Citation Style Language) style.
Quarkdown ships with a selection of citation styles from the [CSL Style Repository](https://github.com/citation-style-language/styles),
including `ieee` (default), `apa`, `chicago-author-date`, `nature`, `modern-language-association`, and many more.

```markdown
.bibliography {bibliography.bib} style:{apa}
```

The full list of supported styles is available in the
[style catalog](https://github.com/quarkdown-labs/kotlin-bibliographer/tree/main/styles).

## Title

By default, the title is *Bibliography*, in the [language](localization.md) set via `.doclang`, if supported. You can set a custom title using the `title` parameter.

> **Example 3**
> 
> ```markdown
> .bibliography {bibliography/file.bib} title:{My bibliography}
> ```
> 
> # My bibliography
> 
> [1] A. Einstein, “Zur Elektrodynamik bewegter Körper. (German) \[On the electrodynamics of moving bodies],” *Annalen der Physik*, vol. 322, Art. no. 10, 1905, doi: [http://dx.doi.org/10.1002/andp.19053221004](http://dx.doi.org/10.1002/andp.19053221004).
> [2] S. Hawking, *A Brief History of Time*. Bantam Books, 1988.
> [3] M. Goossens, F. Mittelbach, and A. Samarin, *The LaTeX Companion*. Reading, Massachusetts: Addison-Wesley, 1993.

### Heading options

The heading that precedes the bibliography can be further customized with the following parameters:

| Parameter | Description | Accepts | Default |
| --- | --- | --- | --- |
| `headingdepth` | Depth of the heading that precedes the bibliography. | Integer | `1` |
| `breakpage` | Whether the heading can start a new page, following the [automatic page break](page-break.md#automatic-break) rules. | Boolean | `yes` |
| `numberheading` | Whether the heading is [numbered](numbering.md) like other headings. | Boolean | `no` |
| `indexheading` | Whether the heading appears in the document’s [table of contents](table-of-contents.md). It is numbered only if `numberheading` is set. | Boolean | `no` |

For example, in `paged` documents the heading starts a new page by default. You can prevent this:

```markdown
.bibliography {file.bib} title:{My bibliography} breakpage:{no}
```