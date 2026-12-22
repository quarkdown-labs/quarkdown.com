# HTML static assets

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Static assets are files that are copied as-is into the HTML output, such as `robots.txt` for search engines, `CNAME` for a custom domain on GitHub Pages, or downloadable files.

Place them in a `public/` directory next to your main source file. When compiling, Quarkdown copies its entire content into the root of the output directory, keeping the same folder structure.

> **Example 1**
> 
> Given this project structure:
> 
> - main.qd
> - public/
> 
>   - robots.txt
>   - CNAME
>   - static/
> 
>     - resume.pdf
> 
> After compiling, the output looks like:
> 
> - My document/
> 
>   - index.html
>   - theme/
> 
>     - ...
>   - script/
> 
>     - ...
>   - robots.txt
>   - CNAME
>   - static/
> 
>     - resume.pdf

## Referencing static assets

Assets can be referenced by their path within `public/`, prefixed by `@/`. For example, an image at `public/logo.png` can be displayed with:

```markdown
![Logo](@/logo.png)
```

> **Why `@`?**
> 
> The `@` prefix stands for the root of the output directory, and is called [media passthrough](media-storage.md#opting-out).
> Without it, Quarkdown would look for the file next to your source file, where it does not exist, and display a warning.
> 
> It also ensures that the path works from any [subdocument](subdocuments.md), regardless of its location in the output.

## Name collisions

Avoid placing files in `public/` with the same name as Quarkdown’s generated files, such as `index.html`, `theme/`, or `script/`. If that happens, there is no guarantee about which version ends up in the output.