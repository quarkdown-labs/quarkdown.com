# Math

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Math functions perform calculations on numbers, such as `.sum`, `.multiply`, `.pow`, `.sqrt`, and `.round`.

> **Example 1**
> 
> ```markdown
> .var {radius} {8}
> 
> If we try to calculate the **surface** of a circle of **radius .radius**,
> we'll find out it's **.pow {.radius} to:{2}::multiply {.pi}::truncate {2}**
> ```
> 
> If we try to calculate the **surface** of a circle of **radius 8**,
> we’ll find out it’s **201.06**

Complex calculations are easier to read with [function call chaining](syntax-of-a-function-call.md#chaining-calls). The following two calls are equivalent, but the second one reads in the order the operations happen:

```markdown
.truncate {.multiply {.pow {.radius} to:{2}} by:{.pi}} {2}
```

```markdown
.pow {.radius} to:{2}::multiply {.pi}::truncate {2}
```

Results are not rounded: `.divide {10} by:{3}` produces `3.3333333`. Use `.round` to round to the nearest integer, or `.truncate` to keep a given number of decimal places.

To display math formulas, rather than computing them, see [*TeX formulae*](tex-formulae.md).

For a complete list of available functions, see the [`Math` documentation](https://quarkdown.com/docs/quarkdown-stdlib/com.quarkdown.stdlib.module.Math).