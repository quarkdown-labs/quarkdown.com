# Listing files

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.listfiles {path}`**  function lists the files and directories inside a directory, as an [iterable](iterable.md).
Combined with [loops](loops.md), it can display or include files automatically, such as all the images of a gallery or all the chapters of a book.

By default, the result contains the absolute paths of the files and directories directly inside `path`, in no particular order.
`path` can be either absolute or relative to the location of the current file. Use a slash (`/`) as the path separator, regardless of the operating system.

> For the following examples, assume the following directory structure:
> 
> - assets/
> 
>   - folder/
> 
>     - file1.txt
>     - file2.txt
>     - file3.md
>     - subfolder/
> 
>       - nested-file1.txt
>       - nested-file2.txt
>       - nested-file3.md

> **Example 1**
> 
> ```markdown
> .listfiles {assets/folder} fullpath:{no}
> ```
> 
> - file1.txt
> - file2.txt
> - file3.md
> - subfolder

The result can be passed to [`.foreach`](loops.md):

> **Example 2**
> 
> ```markdown
> .foreach {.listfiles {assets/folder} fullpath:{no}}
>     name:
>     **File:** .name
> ```
> 
> **File:** file1.txt
> 
> **File:** file2.txt
> 
> **File:** file3.md
> 
> **File:** subfolder

## Full paths

By default, each entry is returned as its absolute path:

> **Example 3**
> 
> ```markdown
> .listfiles {assets/folder}
> ```
> 
> - /home/runner/work/quarkdown/quarkdown/docs/assets/folder/file1.txt
> - /home/runner/work/quarkdown/quarkdown/docs/assets/folder/file2.txt
> - /home/runner/work/quarkdown/quarkdown/docs/assets/folder/file3.md
> - /home/runner/work/quarkdown/quarkdown/docs/assets/folder/subfolder

This can be used in combination with [`.read`](file-text-content.md) to load file content:

> **Example 4**
> 
> ```markdown
> .foreach {.listfiles {assets/folder} directories:{no}}
>     path:
>     Content of .path::filename::codespan is .path::read::codespan
> ```
> 
> Content of `file1.txt` is `File 1`
> 
> Content of `file2.txt` is `File 2`
> 
> Content of `file3.md` is `File 3`

## Recursive traversal

Setting `recursive:{yes}` also lists the content of subdirectories, at any depth.

> **Example 5**
> 
> ```markdown
> .listfiles {assets/folder} recursive:{yes} fullpath:{no}
> ```
> 
> - file1.txt
> - file2.txt
> - file3.md
> - subfolder
> - nested-file1.txt
> - nested-file2.txt
> - nested-file3.md

The root directory itself is never included in the result.

## Filtering by name

The `pattern` parameter keeps only the entries whose **name** matches the given regular expression in full. It is always matched against the name alone, not the directory path, even when `fullpath` or `recursive` is enabled.

> **Example 6**
> 
> ```markdown
> .listfiles {assets/folder} pattern:{.*\.txt} recursive:{yes} fullpath:{no}
> ```
> 
> - file1.txt
> - file2.txt
> - nested-file1.txt
> - nested-file2.txt

## Excluding directories

Set `directories:{no}` to keep only files in the result, omitting subdirectories from the output:

> **Example 7**
> 
> ```markdown
> .listfiles {assets/folder} directories:{no}
> ```
> 
> - /home/runner/work/quarkdown/quarkdown/docs/assets/folder/file1.txt
> - /home/runner/work/quarkdown/quarkdown/docs/assets/folder/file2.txt
> - /home/runner/work/quarkdown/quarkdown/docs/assets/folder/file3.md

## Sorting

By default, the order of the result is unspecified, and may vary between systems. To sort it, set `sortby`:

| Value | Effect |
| --- | --- |
| `none` | No sorting; the result is an unordered collection (default). |
| `name` | Sort by name, ignoring case, with numbers in numeric order (`2` before `10`). |
| `lastmodified` | Sort by the file’s last-modified timestamp. |

The `order` parameter then chooses the direction:

- `ascending` (default): smallest first (A-Z, oldest first).
- `descending`: largest first (Z-A, newest first).

> **Example 8**
> 
> ```markdown
> .listfiles {assets/folder} sortby:{name} order:{descending} fullpath:{no}
> ```
> 
> 1. subfolder
> 2. file3.md
> 3. file2.txt
> 4. file1.txt

## Bulk inclusion of sources

The result can be passed to [`.includeall`](including-other-quarkdown-files.md) to include all files of a directory:

> **Example 9**
> 
> This loads every file under `chapters/` in alphabetical order:
> 
> ```markdown
> .listfiles {chapters} sortby:{name}::includeall
> ```

## Permissions

`.listfiles` follows the same permission model as the other file-reading functions:

- Listing under the project directory requires the `project-read` [permission](cli-compiler.md#available-permissions) (granted by default).
- Listing outside the project directory requires `global-read` (opt-in).