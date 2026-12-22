# Iterable

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

An iterable is a group of values, such as a list, that you can go through one by one with a [loop](loops.md).

Iterables can also be destructured. See [*Destructuring*](destructuring.md) for more information.

## Collection

A Markdown list, bulleted or numbered, is a collection. Its items keep their order.

> **Example 1**
> 
> ```markdown
> .var {letters}
>     - A
>     - B
>     - C
> 
> .foreach {.letters}
>     .1::lowercase
> ```
> 
> a
> 
> b
> 
> c

Nested collections can be represented by nested Markdown lists as well.

> **Example 2**
> 
> ```markdown
> .var {letters}
>     - - A
>       - B
>     - - C
>       - D
>     - - E
>       - F
> 
> .foreach {.letters}
>     .1::first
> ```
> 
> A
> 
> C
> 
> E

An empty collection can be created via **`.emptycollection`**.

## Pair

A pair is an iterable of exactly two values, accessed via `.first` and `.second`.

You can create a pair via **`.pair {first} {second}`**. Each entry of a [dictionary](dictionary.md) is also a pair of a key and a value.

## Dictionary

When passed to a function that expects an iterable, a [dictionary](dictionary.md) is treated as a list of key-value pairs.

## Range

A [range](range.md) of integers, such as `1..5`, is an iterable of those integers, in order.

## Operations

Many functions operate on iterables, such as `getat`, `sorted`, and `average`. They read best with [function call chaining](syntax-of-a-function-call.md#chaining-calls), such as `.myiterable::sorted`.

These functions never modify the original iterable. Those that return an iterable produce a new one: for instance, `prepended` and `appended` produce a new collection with an extra element at the beginning or end, respectively.
Positions, as in `getat`, start from 1.

> **Example 3**
> 
> ```markdown
> .var {letters}
>     - B
>     - C
> 
> .foreach {.letters::prepended {A}::appended {D}}
>     .1
> ```
> 
> A
> 
> B
> 
> C
> 
> D

For a complete list of operations, refer to the standard library’s [`Collection` documentation](https://quarkdown.com/docs/quarkdown-stdlib/com.quarkdown.stdlib.module.Collection).