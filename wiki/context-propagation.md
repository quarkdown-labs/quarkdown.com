# Context propagation

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

When creating reusable components and [functions](declaring-functions.md), you may want to share configuration and other environment values down the call stack.

## Providing and reading values

- **`.provide {key} {value}`**  attaches a value to `key` for the current scope and every function called within it.
- **`.context {key}`**  reads the nearest provided value for `key`.

> **Example 1**
> 
> Here, we propagate the value of `currency` from `.pricing` down to `.plan`:
> 
> ```markdown
> .function {plan}
>     name price:
>     .box {.name plan}
>         .price .context {currency} per month
> 
> .function {pricing}
>     currency:
>     .provide {currency} {.currency}
> 
>     .plan {Starter} {9}
> 
>     .plan {Pro} {29}
> 
> .pricing {EUR}
> ```
> 
> > **Starter plan**
> > 
> > 9 EUR per month
> 
> > **Pro plan**
> > 
> > 29 EUR per month

## Fallback values

If no active scope provides a value for `key`, `.context {key}` returns [`None`](none.md).
Chain it with [`.otherwise`](none.md#operations) to define a fallback when a function is called outside a provider:

> **Example 2**
> 
> ```markdown
> .function {plan}
>     name price:
>     .box {.name}
>         .price .context {currency}::otherwise {USD} per month
> 
> .function {pricing}
>     currency:
>     .provide {currency} {.currency}
> 
>     .plan {Starter} {9}
> 
> .pricing {EUR}
> 
> .plan {Other plan} {5}
> ```
> 
> > **Starter**
> > 
> > 9 EUR per month
> 
> > **Other plan**
> > 
> > 5 USD per month

Just like [`.var`](variables.md#block-variables), `.provide` accepts a value of [any type](typing.md) and can also take an indented [body argument](syntax-of-a-function-call.md#the-body-argument).

> **Example 3**
> 
> ```markdown
> .function {post}
>     text:
>     .text
> 
>     .context {signature}
> 
> .function {newsletter}
>     .provide {signature}
>         Sincerely,
> 
>         .text {*Quarkdown Labs*} variant:{smallcaps}
> 
>     .post {Welcome to Quarkdown!}
> 
> .newsletter
> ```
> 
> Welcome to Quarkdown!
> 
> Sincerely,
> 
> *Quarkdown Labs*