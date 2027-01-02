# Pipeline

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

This section explains how Quarkdown works internally, and is meant for contributors and curious readers.

When you compile a source file, Quarkdown transforms it into an output, such as an HTML document that a browser can display. This process is a **pipeline** of stages, in which the output of each stage is the input of the next one:

1. [**Lexing**](pipeline---lexing.md)
2. [**Parsing**](pipeline---parsing.md)
3. [**Document setup**](pipeline---document-setup.md)
4. [**Function call expansion**](pipeline---function-call-expansion.md)
5. [**Document decoration**](pipeline---document-decoration.md)
6. [**Tree rewrite**](pipeline---tree-rewrite.md)
7. [**Tree traversal**](pipeline---tree-traversal.md)
8. [**Rendering**](pipeline---rendering.md)
9. [**Post-rendering**](pipeline---post-rendering.md)

> *This section aims to be a simplification of what is explained in the author’s Bachelor’s thesis: [Quarkdown – Typesetting versatile di documenti articolati](https://amslaurea.unibo.it/id/eprint/33690/1/garofalo_giorgio_tesi.pdf) (Italian), in which Quarkdown’s architecture is thoroughly explained and documented. The thesis is updated to September 2024, while this section is going to be kept up to date.*
> 
> <img src="media/thesis-cover@-1998706098.png" alt="Dissertation" height="500.0px" />