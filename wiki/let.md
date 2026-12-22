# Let

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.let`** function gives a temporary name to a value, available only within its body. This is useful to avoid repeating a long expression. It accepts two arguments:

1. The value, of [any type](typing.md).
2. A [lambda](lambda.md) body, whose parameter is the value.

> **Example 1**
> 
> ```markdown
> .let {.multiply {4} {2}}
>     area:
>     The area of the rectangle is .area.
>     If it were a triangle, it would have been .divide {.area} by:{2}.
> ```
> 
> The area of the rectangle is 8.
> If it were a triangle, it would have been 4.

The result of `.let` is the output of its body, so it can be used anywhere.

> **Example 2**
> 
> ```markdown
> .center
>     .let {Quarkdown}
>         name:
>         .uppercase {.name}, .lowercase {.name}, .capitalize {.name}
> ```
> 
> QUARKDOWN, quarkdown, Quarkdown

The lambda block also accepts implicit positional parameters. See [*Lambda*](lambda.md) for more information.

> **Example 3**
> 
> ```markdown
> .center
>     .let {Quarkdown}
>         .uppercase {.1}, .lowercase {.1}, .capitalize {.1}
> ```
> 
> QUARKDOWN, quarkdown, Quarkdown