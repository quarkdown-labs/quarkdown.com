# Typing

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Quarkdown is **dynamically typed**: you never declare the type of a value.
Instead, each function expects its arguments to be of a certain type, such as a [number](math.md) or a [boolean](boolean.md),
and Quarkdown converts each argument to the expected type when the function is called.
If the conversion is not possible, for instance when passing `abc` to a function that expects a number, an error is raised.

This means that the same value can be used in different ways, depending on the function it is passed to:

> **Example 1**
> 
> ```markdown
> .var {myvar} {true}
> 
> .if {.myvar}
>     My value is .uppercase {.myvar}
> ```
> 
> My value is TRUE

In the previous example:

- `.var` accepts a value of any type.
- `.if` expects a [boolean](boolean.md), so the value of `myvar` is read as the boolean `true`.
- `.uppercase` expects a string, so the same value is read as the text `true`.

The expected type of each parameter is listed in the function’s [documentation](https://quarkdown.com/docs/quarkdown-stdlib/).
See the *Value types* section of this wiki for all supported types and how to write them.

## Example: source and result

Markdown content is a type too. The following function, a simplified version of one used throughout this wiki,
displays a Quarkdown snippet both as code and as its rendered result:

> **Example 2**
> 
> ```markdown
> .function {sourceresult}
>     source:
>     .code {markdown}
>         .source
>     .source
> 
> .sourceresult
>     ##! Quarkdown
> 
>     Quarkdown was born in **.sum {2000} {24}**
> ```
> 
> ```markdown
> ##! Quarkdown
> 
> Quarkdown was born in **.sum {2000} {24}**
> ```
> 
> ## Quarkdown
> 
> Quarkdown was born in **2024**

The `source` argument is used twice:

- [`.code`](code.md) expects a string, so the source is displayed as-is, as code.
- At the end of the function, it is used as content, so it is rendered as Markdown.