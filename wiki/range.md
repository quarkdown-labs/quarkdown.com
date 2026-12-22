# Range

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

A range is a sequence of consecutive integers, written as **`a..b`**, such as `2..10`. Both ends are included.
It is used, for instance, to iterate a number of times via [`.foreach`](loops.md), or to select lines of a file via [`.read`](file-text-content.md).

Either end can be omitted, making the range *open* on that side:

- Closed range: `a..b`
- Open on the left end: `..b`
- Open on the right end: `a..`
- Open on both ends: `..`

What an open range means depends on the function it is passed to. Most commonly, as in [`.read`](file-text-content.md), an open end means *from the beginning* or *until the end*.

The `..` syntax only accepts non-negative integers written directly, such as `2..10`. When an end is negative or computed, such as by a calculation or a variable, use the **`.range from:{a} to:{b}`** function instead:

```markdown
.foreach {.range from:{1} to:{.count}}
    ...
```

The following examples read different lines of the same file:

> **Example 1**
> 
> ```markdown
> .code
>     .read {assets/point.ts}
> ```
> 
> ```
> export class Point {
>     x: number;
>     y: number;
> 
>     constructor(x: number, y: number) {
>         this.x = x;
>         this.y = y;
>     }
> }
> ```

> **Example 2**
> 
> ```markdown
> .code
>     .read {assets/point.ts} lines:{5..7}
> ```
> 
> ```
>     constructor(x: number, y: number) {
>         this.x = x;
>         this.y = y;
> ```

> **Example 3**
> 
> ```markdown
> .code 
>     .read {assets/point.ts} lines:{..3}
> ```
> 
> ```
> export class Point {
>     x: number;
>     y: number;
> ```

> **Example 4**
> 
> ```markdown
> .code
>     .read {assets/point.ts} lines:{5..}
> ```
> 
> ```
>     constructor(x: number, y: number) {
>         this.x = x;
>         this.y = y;
>     }
> }
> ```