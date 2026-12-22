# Extending functions

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Extending a function lets you transform, decorate, or replace its behavior, while keeping access to the original.

> This is the backbone of the [element styling](element-styling.md) engine, when the extended function is a [Markdown primitive](primitives.md), such as [`.heading`](headings.md). See its page for more details about extending Markdown elements.

You can extend any existing function, built-in or [your own](declaring-functions.md), using the **`.extend`**  function.
From that point onward, every call to the function goes through the extension, which wraps the original.

> **Example 1**
> 
> ```markdown
> .function {greet}
>     name:
>     Hello, .name!
> 
> .extend {greet}
>     .super::uppercase
> 
> .greet {world}
> ```
> 
> HELLO, WORLD!

## Accessing the original

Within the extension body, the original function is available as **`.super`**. Calling it invokes the original function with the same arguments the extended function was called with.

## Parameters

To read the arguments the caller passed, declare them as parameters of the extension body, which is a [lambda](lambda.md). Their names must match those of the original function’s parameters.

Since `.super` is the original function, it accepts the same arguments. Any argument you pass to it replaces the one from the caller, while the arguments you leave out are passed unchanged.

> **Example 2**
> 
> ```markdown
> .function {greet}
>     greeting name:
>     .greeting, .name!
> 
> .extend {greet}
>     name:
>     .super greeting:{Howdy}
> 
> .greet {Hello} {world}
> ```
> 
> Howdy, world!

> **Example 3**
> 
> New argument values can also rely on the original arguments, letting you transform them before passing them on:
> 
> ```markdown
> .function {greet}
>     greeting name:
>     .greeting, .name!
> 
> .extend {greet}
>     greeting name:
>     .super greeting:{.greeting::uppercase}
> 
> .greet {Hello} {world}
> ```
> 
> HELLO, world!

You only need to declare the parameters you actually use in the body, and they are always optional.

> **Example 4**
> 
> ```markdown
> .function {greet}
>     greeting name surname:
>     .greeting, .name .surname!
> 
> .extend {greet}
>     name:
>     .super name:{.name::uppercase}
> 
> .greet {Hello} name:{John} surname:{Doe}
> ```
> 
> Hello, JOHN Doe!

## Conditional extension

The optional `where` argument, a [lambda](lambda.md) returning a boolean, restricts the extension to the calls that meet a condition. The other calls go straight to the original function. Its parameters follow the same rules as the body’s.

> **Example 5**
> 
> ```markdown
> .function {greet}
>     greeting name:
>     .greeting, .name!
> 
> .extend {greet} where:{name: .name::equals {world}}
>     greeting:
>     .super greeting:{.greeting::uppercase}
> 
> .greet {Hello} {world}
> 
> .greet {Hello} {John}
> ```
> 
> HELLO, world!
> 
> Hello, John!

> **Example 6**
> 
> Built-in functions, such as [`.heading`](headings.md), can be extended. See [*Element styling*](element-styling.md) for more details.
> 
> ```markdown
> .extend {heading} where:{depth: .depth::islower than:{4}}
>     content:
>     .super background:{teal}
> 
> ## H2
> 
> ## H3
> 
> ## H4
> ```
> 
> ## H2
> 
> ### H3
> 
> #### H4

## Chaining multiple extensions

You can extend the same function multiple times. A call goes through the extensions in the order they were declared, each one passing its arguments to the next via `.super`, down to the original function.

> **Example 7**
> 
> ```markdown
> .extend {heading}
>     .super foreground:{blue}
> 
> .extend {heading}
>     .super foreground:{green}
> 
> .extend {heading} where:{depth: .depth::equals {2}}
>     .super foreground:{red}
> 
> ## H2
> 
> ### H3
> ```
> 
> ## H2
> 
> ### H3

As a result, when multiple extensions set the same argument, the one declared last wins: in the example above, `## H2` is red, and `### H3` is green.
Likewise, `where` conditions are checked in declaration order.

### Resetting values in a chain

Passing [`.none`](none.md) to an optional parameter restores its default value.

> **Example 8**
> 
> Here, the outer extension colors every heading, and the inner one resets the styling on depth-3 headings only.
> 
> ```markdown
> .extend {heading}
>     .super background:{teal}
> 
> .extend {heading} where:{depth: .depth::equals {3}}
>     .super background:{.none}
> 
> ## H2
> 
> ### H3
> 
> #### H4
> ```
> 
> ## H2
> 
> ### H3
> 
> #### H4

## Scoping extensions

Extensions declared inside a body, such as within [`.if`](conditional-statements.md) or a [function](declaring-functions.md), only apply inside it.

> **Example 9**
> 
> ```markdown
> .function {greet}
>     Hello
> 
> .if {yes}
>     .extend {greet}
>         Hi
> 
>     .greet
> 
> .greet
> ```
> 
> Hi
> 
> Hello