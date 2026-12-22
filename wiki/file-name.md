# File name

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.filename {path}`**  function returns the name of a file, without its directory. Set `extension:{no}` to also remove the extension. The file must exist.

> The `path` parameter can be either absolute or relative to the location of the current file. Use a slash (`/`) as the path separator, regardless of the operating system.

> **Example 1**
> 
> ```markdown
> .filename {assets/point.ts} extension:{no}
> ```
> 
> point

This can be particularly useful when combined with [`.listfiles`](listing-files.md).