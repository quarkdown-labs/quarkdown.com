# File Tree

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.filetree`**  function displays a file tree, such as a project structure, from a Markdown list.
An item with nested items is displayed as a directory, and any other item as a file.

To display an item without nested items as a directory, add a trailing slash (`/`), which is not displayed.

> **Example 1**
> 
> ```markdown
> .filetree
>     - src
>       - components
>         - Button.ts
>         - Card.ts
>       - index.ts
>     - target/
>     - README.md
> ```
> 
> - src/
> 
>   - components/
> 
>     - Button.ts
>     - Card.ts
>   - index.ts
> - target/
> - README.md

## Ellipsis

An item with `...` as its text is displayed as an ellipsis, representing omitted content.

> **Example 2**
> 
> ```markdown
> .filetree
>     - src
>       - main.ts
>       - ...
>     - LICENSE
>     - README.md
> ```
> 
> - src/
> 
>   - main.ts
>   - ...
> - LICENSE
> - README.md

## Highlighting entries

Making an item **bold** highlights it, drawing attention to specific files or directories.

> **Example 3**
> 
> ```markdown
> .filetree
>     - **src**
>       - main.ts
>       - utils.ts
>     - LICENSE
>     - **README.md**
> ```
> 
> - src/
> 
>   - main.ts
>   - utils.ts
> - LICENSE
> - README.md