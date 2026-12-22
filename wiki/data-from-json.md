# Data from JSON

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.json {path}`**  function loads data from a JSON file, to display or process in your document.

> The `path` parameter can be either absolute or relative to the location of the current file. Use a slash (`/`) as the path separator, regardless of the operating system.

The result depends on the content of the file, and nested values are converted the same way:

- A JSON *object* is loaded as a [dictionary](dictionary.md), which you can query with [`.get`](dictionary.md).
- A JSON *array* is loaded as an [iterable](iterable.md), which you can iterate with [`.foreach`](loops.md) or manipulate with any iterable operation.

> **Example 1**
> 
> ```markdown
> .code {json}
>     .read {assets/config.json}
> 
> .json {assets/config.json}::get {database}::get {host}
> ```
> 
> ```json
> {
>   "name": "Quarkdown",
>   "database": {
>     "host": "localhost",
>     "port": 5432
>   },
>   "features": ["math", "diagrams", "footnotes"]
> }
> ```
> 
> localhost

> **Example 2**
> 
> ```markdown
> .code {json}
>     .read {assets/people.json}
> 
> .json {assets/people.json}::foreach
>     **.1::get {name}** is from .1::get {address}::get {country}
> ```
> 
> ```json
> [
>   {"name": "Alice", "address": {"country": "USA"}},
>   {"name": "Bob", "address": {"country": "Italy"}},
>   {"name": "Carol", "address": {"country": "Japan"}}
> ]
> ```
> 
> **Alice** is from USA
> 
> **Bob** is from Italy
> 
> **Carol** is from Japan