# None

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

*None* is a special value that represents the absence of a value, similar to `null` in many programming languages.
Some functions return it when they have no result, such as `.first` on an empty list, and it is the value of [optional parameters](declaring-functions.md#optional-parameters) that were not passed.

## Operations

| Function | Description | Return type |
| --- | --- | --- |
| `.none` | Creates an empty value. | `none` |
| `.isnone {value}` | Checks whether `value` is `none`. | [`Boolean`](boolean.md) |
| `.otherwise {value} {fallback}` | Returns `value` if it is not `none`, `fallback` otherwise. Works best with [function call chaining](syntax-of-a-function-call.md#chaining-calls). | Type of either `value` or `fallback` |
| `.ifpresent {value} {lambda}` | If `value` is not `none`, maps it to a new value according to the [lambda](lambda.md). If `none`, returns `none`. Works best with function call chaining. | Type returned by `lambda`, or `none` |
| `.takeif {value} {lambda}` | Returns `value` if the boolean-returning [lambda](lambda.md) is accepted on `value`. Returns `none` otherwise. Works best with function call chaining. | Type of `value`, or `none` |

## Passing None to functions

Passing `none` to an optional parameter that accepts it, such as an optional color, is the same as not passing that argument at all.
A required parameter still needs an argument, even if it accepts `none`: in that case, `none` can be the argument.
Some optional parameters do not accept `none`, and raise an error instead: check the function’s documentation.

This is useful when a value might or might not be `none`, such as an optional parameter of your own function, and you want to pass it on without checking first:

> **Example 1**
> 
> ```markdown
> .function {highlight} 
>     color?:
>     .container background:{.color}
>         Value of color: .color
> 
> 1. .highlight {teal}
> 2. .highlight
> ```
> 
> 1. Value of color: teal
> 2. Value of color: `None`

## Example operations

> **Example 2**
> 
> ```markdown
> Hi! I'm .name::otherwise {unnamed}
> ```
> 
> - If `name` is `John`: *Hi! I’m John*
> - If it is `none`: *Hi! I’m unnamed*

> **Example 3**
> 
> ```markdown
> .num::takeif {x: .x::equals {5}}
> ```
> 
> - If `num` is 5: *5*
> - Otherwise: *None*
> 
> > Curious about the `x:` syntax? It declares a parametric [inline `Lambda`](lambda.md#inline-lambda). Check its page for further details.

> **Example 4**
> 
> ```markdown
> .num::takeif {x: .x::iseven}::ifpresent {Even}::otherwise {Odd}
> ```
> 
> - If `num` is even: *Even*
> - Otherwise: *Odd*

> **Example 5**
> 
> ```markdown
> .x::ifpresent {Yes, .1 is present}::otherwise {Not present}
> ```
> 
> - If `x` is `something`: *Yes, something is present*
> - If it is `none`: *Not present*
> 
> > Here, the lambda parameter is implicit and accessed by position.