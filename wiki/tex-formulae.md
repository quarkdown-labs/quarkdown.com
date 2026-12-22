# TeX formulae

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Quarkdown supports math equations and formulae written in TeX, the notation used by LaTeX. In HTML and PDF output, they are displayed via [KaTeX](https://www.katex.org), which supports most LaTeX math commands.

## Inline

Inline equations are written between two `$` symbols. Put a space between each `$` and the expression.
Place each outer `$` next to a space, punctuation such as `($ x $)`, or the beginning or end of a line.
This avoids mistaking prices, such as `$5`, for equations.

> **Example 1**
> 
> ```markdown
> Let $ \overline v = \frac {\Delta x} {\Delta t} $ be the **average velocity** of an object.
> ```
> 
> Let $\overline v = \frac {\Delta x} {\Delta t}$ be the **average velocity** of an object.

## One-line block

Block equations use the same syntax as inline ones. Put them on their own line, with blank lines around them. The output centers them:

> **Example 2**
> 
> ```markdown
> The following function is a **Fourier Transform**:
> 
> $ F(u) = \int^{+\infty}_{-\infty} f(x) e^{-i 2\pi x} dx $
> ```
> 
> The following function is a **Fourier Transform**:
> 
> $$F(u) = \int^{+\infty}_{-\infty} f(x) e^{-i 2\pi x} dx$$

> The blank line before the equation is required. Without it, the equation is part of the preceding paragraph, and is displayed inline:
> 
> > **Example 3**
> > 
> > ```markdown
> > The following function is a **Fourier Transform**:
> > $ F(u) = \int^{+\infty}_{-\infty} f(x) e^{-i 2\pi x} dx $
> > ```
> > 
> > The following function is a **Fourier Transform**:
> > $F(u) = \int^{+\infty}_{-\infty} f(x) e^{-i 2\pi x} dx$

## Multiline block

A block equation can span multiple lines, with a syntax similar to fenced code blocks, using three `$` symbols as delimiters.

> **Example 4**
> 
> ```markdown
> $$$
> f(x) =
> \begin{cases}
>     0 & \text{if } x = 0 \\
>     1 & \text{if } x \neq 0
> \end{cases}
> $$$
> ```
> 
> $$f(x) =
> \begin{cases}
>     0 & \text{if } x = 0 \\
>     1 & \text{if } x \neq 0
> \end{cases}$$

## The `.math` function

Equations can also be created via the **`.math`** [primitive function](primitives.md). This is useful when the equation is computed by other functions, or to style a specific equation.

> **Example 5**
> 
> ```markdown
> .math
>     E = mc^2
> 
> <!-- or, equivalently -->
> 
> .math {E = mc^2}
> ```
> 
> $$E = mc^2$$
> 
> $$E = mc^2$$

`.math` produces a block equation when it is a [block function call](syntax-of-a-function-call.md#block-vs-inline-function-calls), on its own line, and an inline equation when it is within text. You can override this via the `block` parameter.

> **Example 6**
> 
> ```markdown
> Inline: .math {2 + 2}
> ```
> 
> Inline: $2 + 2$

Unlike the `$` syntax, function calls within `.math` are evaluated:

> **Example 7**
> 
> ```markdown
> .var {n} {5}
> 
> .math
>     f(.n) = .n::multiply {2}
> ```
> 
> $$f(5) = 10$$

### Styling

Both inline and block equations accept the same [styling properties](element-styling-properties.md) as containers.

> **Example 8**
> 
> ```markdown
> .math fontsize:{larger}
>     \pi \approx 3.14
> ```
> 
> $$\pi \approx 3.14$$

### Extending

`.math` backs the standard `$ ... $` syntax, so [extending it](element-styling.md) affects every equation in the document at once.

> **Example 9**
> 
> ```markdown
> .extend {math}
>     .super foreground:{skyblue}
> 
> .extend {math} where:{block: .block}
>     .super fontsize:{larger}
> 
> $ a^2 + b^2 = c^2 $
> 
> Inline: $ a^2 + b^2 = c^2 $
> ```
> 
> $$a^2 + b^2 = c^2$$
> 
> Inline: $a^2 + b^2 = c^2$

## Macros

You can define your own TeX commands via the `.texmacro` function. See [*TeX macros*](tex-macros.md).

## Extensions

External [packages](packages.md) can port LaTeX packages as sets of TeX macros. For example, [`@atoms/siunitx`](https://studio.quarkdown.com/atoms/@atoms/siunitx) provides the commands of LaTeX’s [siunitx](https://ctan.org/pkg/siunitx) package:

```markdown
.include {@atoms/siunitx:1.0.0}

$ \qty{9.81}{\meter\per\second\squared} $
```

Renders as $9.81\,\mathrm{m/s^2}$.