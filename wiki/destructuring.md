# Destructuring

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Destructuring splits a value into its parts, giving a name to each one. For instance, a [pair](iterable.md#pair) has two parts, and an [iterable](iterable.md) can have many.
It is most commonly used to iterate over the keys and values of a [dictionary](dictionary.md).

The following types support destructuring:

- [`Iterable`](iterable.md), including [`Pair`](iterable.md#pair)
- [`Dictionary`](dictionary.md), as an iterable of pairs

A value passed to a [lambda](lambda.md) is destructured when all of the following conditions are met:

- its type supports destructuring;
- the lambda receives a single value, such as the current element in [`.foreach`](loops.md);
- the lambda declares more than one parameter.

Each parameter then receives one part of the value, in order.

## Example: `.foreach`

In this example, we define a [Dictionary](dictionary.md) and iterate over its destructured key-value components.

> **Example 1**
> 
> ```markdown
> .var {mydictionary}
>     .dictionary
>         - a: 1
>         - b: 2
>         - c: 3
> 
> .foreach {.mydictionary}
>     key value:
>     **.key** has value **.value**
> ```
> 
> **a** has value **1**
> 
> **b** has value **2**
> 
> **c** has value **3**

## Example: `.sorted`

In this example, we define a [Dictionary](dictionary.md) and iterate over its destructured key-value components using `.foreach`, but only after sorting its entries by value using [`.sorted`](iterable.md#operations), which takes a lambda that defines the ordering criteria.

> **Example 2**
> 
> ```markdown
> .var {mydictionary}
>     .dictionary
>         - a: 3
>         - b: 1
>         - c: 2
> 
> .foreach {.mydictionary::sorted by:{name value: .value}}
>     name value:
>     .name
> ```
> 
> b
> 
> c
> 
> a