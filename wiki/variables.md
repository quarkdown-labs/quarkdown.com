# Variables

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Variables store values to reuse throughout your document, avoiding repetition and enabling dynamic content.

## Defining a variable

Use **`.var {name} {value}`** to define a variable. The value can be of [any type](typing.md): text, numbers, booleans, lists, or even entire layouts.

```markdown
.var {name} {Quarkdown}
```

## Accessing a variable

Once defined, a variable is accessed like a function without arguments:

> **Example 1**
> 
> ```markdown
> .var {name} {Quarkdown}
> 
> Hello, **.name**!
> ```
> 
> Hello, **Quarkdown**!

## Reassigning a variable

You can change a variable’s value at any point. There are two equivalent ways to do this:

- `.myvar {newvalue}`
- `.var {myvar} {newvalue}`

> **Example 2**
> 
> ```markdown
> .var {mynumber} {5}
> 
> .mynumber
> 
> .mynumber {.mynumber::sum {1}}
> 
> .mynumber
> ```
> 
> 5
> 
> 6

## Block variables

The value can also be passed as an indented [body argument](syntax-of-a-function-call.md#the-body-argument), spanning multiple lines.
This is useful for storing lists, reusable layouts, or any other block content.

> **Example 3**
> 
> ```markdown
> .var {myrow}
>     .row gap:{2cm}
>         A
> 
>         B
> 
>         C
> 
> .container background:{teal} padding:{1cm}
>     .myrow
> ```
> 
> A
> 
> B
> 
> C

## When values are computed

The value is computed once, when the variable is defined. If it contains function calls, the variable stores their result:

> **Example 4**
> 
> ```markdown
> .var {a} {2}
> .var {double} {.multiply {.a} by:{2}}
> 
> .a {10}
> 
> .double
> ```
> 
> 4

To recompute a value each time it is used, [declare a function](declaring-functions.md) instead.

## Scope

A variable defined inside the body of [`.foreach`](loops.md), [`.if`](conditional-statements.md), or a [function](declaring-functions.md) is only available inside it.
Other bodies, such as the one of [`.container`](container.md), do not limit scope: a variable defined there is still available after it.
Changing the value of a variable defined outside, instead, updates it everywhere.

For a temporary name that only exists within a block, see the [`.let`](let.md) function.