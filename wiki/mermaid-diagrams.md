# Mermaid diagrams

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.mermaid`** function displays diagrams written in [Mermaid](https://mermaid.js.org/intro/), a text-based syntax for flowcharts, pie charts, class and sequence diagrams, and much more.

Its body is the Mermaid code. See [Mermaid’s documentation](https://mermaid.js.org/intro/) for its syntax.

> **Example 1**
> 
> ```markdown
> .mermaid
>     flowchart TD
>         A([Start]) --> B[Enter username and password]
>         B --> C{Correct?}
>         C -- Yes --> D[Redirect to dashboard]
>         C -- No --> E[Show error message]
>         D --> F([End])
>         E --> F
> ```
> 
> ```mermaid
> flowchart TD
>     A([Start]) --> B[Enter username and password]
>     B --> C{Correct?}
>     C -- Yes --> D[Redirect to dashboard]
>     C -- No --> E[Show error message]
>     D --> F([End])
>     E --> F
> ```

Function calls within the Mermaid code are evaluated, so diagrams can include computed values:

> **Example 2**
> 
> ```markdown
> .var {n1} {2}
> .var {n2} {3}
> 
> .mermaid
>     flowchart TD
>         A([Start]) --> B{.n1 + .n2 = ?}
>         B -- .sum {.n1} {.n2} --> C([Correct])
> ```
> 
> ```mermaid
> flowchart TD
>     A([Start]) --> B{2 + 3 = ?}
>     B -- 5 --> C([Correct])
> ```

## Diagram from file

To keep a diagram in a separate file, load it via [**`.read`**](file-text-content.md):

```markdown
.mermaid
    .read {chart.mmd}
```

## Diagram caption and numbering

The optional `caption` argument adds a caption to the diagram, which is then [numbered](numbering.md) as a figure.

> **Example 3**
> 
> ```markdown
> .mermaid caption:{My Mermaid diagram.}
>     flowchart TD
>         A([Start]) --> B[Enter username and password]
>         B --> C{Correct?}
>         C -- Yes --> D[Redirect to dashboard]
>         C -- No --> E[Show error message]
>         D --> F([End])
>         E --> F
> ```
> 
> ![Diagram with caption](media/with-caption@-1604404697.png)

> **Example 4**
> 
> To number the diagram without a caption, pass an empty caption.
> 
> ```markdown
> .mermaid caption:{}
>     flowchart TD
>         A([Start]) --> B[Enter username and password]
>         B --> C{Correct?}
>         C -- Yes --> D[Redirect to dashboard]
>         C -- No --> E[Show error message]
>         D --> F([End])
>         E --> F
> ```
> 
> ![Diagram with empty caption](media/numbered@1648847614.png)