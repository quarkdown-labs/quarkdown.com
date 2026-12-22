# TeX macros

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

A macro is a custom TeX command, which saves you from repeating long expressions in [TeX formulae](tex-formulae.md).

The **`.texmacro {name} {content}`**  function defines a macro, which can then be used in any equation of the document. The name includes the leading backslash.

> **Example 1**
> 
> ```markdown
> .texmacro {\gradient} {\nabla}
> 
> $ \gradient f $
> ```
> 
> $$\gradient f$$

The content can also be written as a [body argument](syntax-of-a-function-call.md#the-body-argument):

> **Example 2**
> 
> ```text
> .texmacro {\gradient}
>     \nabla
> ```

## Parameters

Macros can accept arguments, which are referenced in the content as `#1`, `#2`, and so on.

> **Example 3**
> 
> ```markdown
> .texmacro {\sumlim}
>     \sum_{#1}^{#2}
> 
> $ \sumlim{i=1}{n} a_i $
> ```
> 
> $$\sumlim{i=1}{n} a_i$$

## Composing

As in LaTeX, macros can be combined:

> **Example 4**
> 
> ```markdown
> .texmacro {\hello}
>     \text {Hello, \textit {world}}
> 
> .texmacro {\highlight}
>     \colorbox{blue}{#1}
> 
> $ \highlight{\hello} $
> ```
> 
> $$\highlight{\hello}$$

A macro can also use other macros in its content:

> **Example 5**
> 
> ```markdown
> .texmacro {\hello}
>     \text {Hello, \textit {world}}
> 
> .texmacro {\highlighthello}
>     \colorbox{blue}{\hello}
> 
> $ \highlighthello $
> ```
> 
> $$\highlighthello$$