# Declaring functions

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

You can declare functions using the **`.function`**  function (in Quarkdown, everything is a function!).

It accepts two arguments: the function name and its body. The function can then be called like any other function (see [*Syntax of a function call*](syntax-of-a-function-call.md)).

> **Example 1**
> 
> ```markdown
> .function {helloworld}
>     Hello, world!
> 
> .helloworld
> ```
> 
> Hello, world!

## Parameters

Parameters are declared by name in the first line of the body, separated by spaces and followed by a colon. The body is a [lambda](lambda.md).
Within the body, each argument can be accessed by the name of its parameter, just like a [variable](variables.md).

> **Example 2**
> 
> ```markdown
> .function {greet}
>     to from:
>     Hello, .to from .from!
> 
> .greet {world} {John}
> ```
> 
> Hello, world from John!

> You can name arguments to improve readability:
> 
> ```markdown
> .greet {world} from:{John}
> ```

### Optional parameters

If a function parameter ends with a question mark `?`, it becomes optional. When you do not provide the corresponding argument, it receives the value [`None`](none.md).

> **Example 3**
> 
> ```markdown
> .function {greet}
>     to from?:
>     Hello, .to from .from!
> 
> .greet {world}
> 
> .greet {world} {John}
> ```
> 
> Hello, world from None!
> 
> Hello, world from John!

`None` provides several useful [operations](none.md#operations), such as `.otherwise` for placeholders that emulate default parameter values.

> **Example 4**
> 
> ```markdown
> .function {greet}
>     to from?:
>     Hello, .to from .from::otherwise {unnamed}!
> 
> .greet {world}
> 
> .greet {world} {John}
> ```
> 
> Hello, world from unnamed!
> 
> Hello, world from John!

### Block parameters

The body argument of a call, the indented block below it, always goes to the last parameter of the function. There is no special syntax to declare it: just define the function as usual.

> **Example 5**
> 
> ```markdown
> .function {myexample}
>     title content:
>     .box {.title}
>         .content
> 
> .myexample {Example title}
>     This is the content of the example.
> ```
> 
> > **Example title**
> > 
> > This is the content of the example.

## Returning values

In Quarkdown, there are no return statements: everything the body produces becomes the output of the function. Content skipped by [conditional statements](conditional-statements.md) is not part of it.

> **Example 6**
> 
> ```markdown
> .function {myfunction}
>     .if {.iseven {3}}
>         A
>     B
> 
> .myfunction
> ```
> 
> B

Functions can return any Markdown content.

> **Example 7**
> 
> ```markdown
> .function {greet}
>     to from:
>     **Hello, .to** from .from!
> 
> .greet {world} from:{John}
> ```
> 
> **Hello, world** from John!

Quarkdown is [dynamically typed](typing.md), so functions can return any type of value, such as numbers and booleans.

> **Example 8**
> 
> ```markdown
> .function {area}
>     width height:
>     .multiply {.width} by:{.height}
> 
> The area of the rectangle is **.area {4} {2}**.
> ```
> 
> The area of the rectangle is **8**.

> **Example 9**
> 
> ```markdown
> .function {isadult}
>     age:
>     .age::isgreater than:{18}
> 
> .if {.isadult age:{20}}
>     You're an adult!
> ```
> 
> You’re an adult!

## Overwriting functions

A function can be declared again with the same name at any point. The new definition replaces the previous one from that point onward, within the same scope. This also applies to built-in functions.

> **Example 10**
> 
> ```markdown
> .uppercase {Quarkdown}
> 
> .function {uppercase}
>     text:
>     .text::lowercase
> 
> .uppercase {Quarkdown}
> ```
> 
> QUARKDOWN
> 
> quarkdown