# Conditional statements

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.if`** function displays content only if a condition is met:

1. The first argument is the condition, a [boolean](boolean.md), such as `yes`, `no`, or a function call that returns one.
2. The body is the content to display if the condition is met. Otherwise, it is skipped entirely, and any function call within it has no effect.

> **Example 1**
> 
> ```markdown
> .if {yes}
>     Hello, Quarkdown!
> ```
> 
> Hello, Quarkdown!

## Nesting

The result of `.if` is its body if the condition is met, and nothing otherwise. Conditions can be nested: the innermost content is displayed only if all conditions are met.

> **Example 2**
> 
> ```markdown
> .if {yes}
>     .if {no}
>         .if {yes}
>             .if {yes}
>                 Hello!
> ```

This lets you use `.if` anywhere, for instance to conditionally include an element in a [stack](stacks.md):

> **Example 3**
> 
> ```markdown
> .row gap:{1cm}
>     A
> 
>     .if {.iseven {3}}
>         B
> 
>     C
> ```
> 
> A
> 
> C

## Negation

The **`.ifnot`** function is the opposite of `.if`: it displays content only if the condition is *not* met.

Quarkdown does not have an *else* statement, but you can combine `.if` and `.ifnot`. To avoid computing the condition twice, store it via [`.let`](let.md):

> **Example 4**
> 
> ```markdown
> .let {.iseven {3}}
>     condition:
>     .if {.condition}
>         3 is even!
>     .ifnot {.condition}
>         3 is odd!
> ```
> 
> 3 is odd!

> `.ifnot {.condition}` is equivalent to `.if {.condition::not}`