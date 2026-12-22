# Subdocuments

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

A Quarkdown document can consist of multiple pages, each compiled separately and linked to the others, as in this wiki. Each page is a ***subdocument***.

A subdocument is a source file that another subdocument links to. For instance, [this link](quickstart.md) points to the *Quickstart* subdocument of this wiki.

Every project has at least one subdocument: the main file, called the *root*.

> Do not confuse subdocuments with [inclusion](including-other-quarkdown-files.md). See [*Inclusion vs. subdocuments*](inclusion-vs-subdocuments.md) for a comparison.

## Referencing subdocuments

A Markdown link to a local `.qd` or `.md` file is a link to a subdocument, which is compiled along with the document.

```markdown
[My subdocument](file.qd)
```

You can also link to a specific section within a subdocument by appending an anchor:

```markdown
[Section A of my subdocument](file.qd#section-a)
```

Equivalently, you can use the **`.subdocument {path} {label?}`**  function:

```markdown
.subdocument {file.qd} label:{My subdocument}
```

Unlike the link syntax, the function accepts paths computed by other functions. For instance, combined with [`.listfiles`](listing-files.md) and a [loop](loops.md), it links all documents in a directory:

```markdown
.foreach {.listfiles {pages} sortby:{lastmodified} order:{descending}}
    path:
    .subdocument {.path} label:{.path::filename}
```

<img src="media/list-files@-1077054745.png" alt="List files" width="400.0px" />

Each subdocument is compiled only once, no matter how many times it is linked, so subdocuments can link to each other freely.

## Context inheritance

A subdocument is compiled like an independent document, with one important difference: **it inherits everything defined in the file that links to it**: metadata, theme, functions, variables, and more.
This way, setup only needs to be written once, in the main file.

> **Example 1**
> 
> > `main.qd`:
> > 
> > ```markdown
> > .doctype {paged}
> > .theme {darko}
> > .pageformat margin:{1cm}
> > 
> > .function {greet}
> >     Hello!
> > 
> > [Introduction](introduction.qd)
> > ```
> 
> > `introduction.qd`:
> > 
> > ```markdown
> > No need to set the document up again, it's already inherited!
> > 
> > .greet
> > ```

Unlike [`.include`](including-other-quarkdown-files.md), inheritance only goes one way: what the subdocument defines does not affect the file that links to it.

> **Example 2**
> 
> The following example produces an error because `greet` is not defined in the referrer context:
> 
> > `main.qd`:
> > 
> > ```markdown
> > [Introduction](introduction.qd)
> > 
> > .greet <!-- Error: unresolved -->
> > ```
> 
> > `introduction.qd`:
> > 
> > ```markdown
> > .function {greet}
> >     Hello!
> > ```

## Working directory

Relative paths in a subdocument are resolved from the subdocument’s own location, not from the file that links to it:

- main.qd
- pages/

  - introduction.qd
- images/

  - image.png

Whereas `main.qd` can reference `images/image.png`, `introduction.qd` should reference it as `../images/image.png`.

> Images and other media are still copied to the output by the [media storage system](media-storage.md).

## Subdocument graph

The **`.subdocumentgraph`** function displays a diagram of all subdocuments, with arrows showing which ones link to which:

<img src="media/graph@-1518434491.png" alt="Graph" width="700.0px" />

## Output

Subdocuments are exported differently depending on the output target.

### HTML

Each subdocument is exported as a separate folder, next to the root’s `index.html`.

Themes and scripts are shared by all subdocuments, while [media](media-storage.md) is stored per subdocument.

- MyDocument/

  - media
  - theme
  - script
  - introduction/

    - media
    - index.html
  - conclusion/

    - media
    - index.html
  - index.html

### PDF

Each subdocument is exported as a separate PDF file.

- MyDocument/

  - index.pdf
  - introduction.pdf
  - conclusion.pdf

> Subdocument links in PDF output are not navigable yet.

If there are no subdocuments besides the root, a single `MyDocument.pdf` file is generated instead.

### Output naming

By default, the output of each subdocument is named after its source file. This can be changed via the `--subdoc-naming <strategy>` compiler option, for all output formats.

> **Example 3**
> 
> `getting-started.qd` → `getting-started.pdf`

#### Document name

With `--subdoc-naming document-name`, the output of each subdocument is named after its [`.docname`](document-metadata.md), or after its source file if it does not set one.
Two subdocuments with the same name overwrite each other’s output.

> **Example 4**
> 
> `getting-started.qd` with `.docname {Getting Started}` → `Getting-Started.pdf`

#### Minimizing name collisions

All subdocument outputs are placed in the same directory. As a result, two source files with the same name in different directories, such as `a/intro.qd` and `b/intro.qd`, overwrite each other’s output.

The default naming keeps URLs readable. If such collisions cannot be avoided, `--subdoc-naming collision-proof` appends a unique code to each name.

> **Example 5**
> 
> `getting-started.qd` → `getting-started@12345678.pdf`