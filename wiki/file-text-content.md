# File text content

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.read {path}`**  function reads the text content of a file.
The result is plain text: to evaluate the content of a Quarkdown file, use [`.include`](including-other-quarkdown-files.md) instead.

> The `path` parameter can be either absolute or relative to the location of the current file. Use a slash (`/`) as the path separator, regardless of the operating system.

The optional `lines` parameter, a [range](range.md), reads only some lines of the file, numbered from 1, both ends included. A range beyond the end of the file causes an error. If omitted, the entire file is read.

```markdown
.read {myfile.txt} lines:{3..8}
```

Open ranges work as follows:

- If the range is open on the left end (`..N`), Quarkdown reads from the beginning of the file to line `N`.
- If the range is open on the right end (`N..`), Quarkdown reads from line `N` to the end of the file.
- If the range is open on both ends (`..`), Quarkdown reads the entire file.

> **Example 1**
> 
> `.read` is particularly useful in combination with functions such as [`.code`](code.md), [`.mermaid`](mermaid-diagrams.md) and [`.css`](css.md) to load code snippets from external files.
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