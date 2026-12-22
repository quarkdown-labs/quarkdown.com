# Code

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

You can create code blocks with the standard Markdown syntax: either fenced by three backticks or tildes, or indented by 4 spaces or 1 tab.

> **Example 1**
> 
> ````markdown
> ```javascript
> function greet(name) {
>     return `Hello, ${name}!`;
> }
> ```
> ````
> 
> ```javascript
> function greet(name) {
>     return `Hello, ${name}!`;
> }
> ```

Quarkdown also provides the **`.code`**  function, which offers more options, such as loading code from a file.

> **Example 2**
> 
> ```markdown
> .code lang:{javascript}
>     function greet(name) {
>         return `Hello, ${name}!`;
>     }
> ```
> 
> ```javascript
> function greet(name) {
>     return `Hello, ${name}!`;
> }
> ```

## `.code` vs. standard code blocks

### Content processing

Standard code blocks display their content as-is. Within `.code`, instead, **function calls are evaluated** before the result is displayed as code. This is particularly useful with [`.read`](file-text-content.md), to load code from a file:

> **Example 3**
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

### Language specification

Standard fenced code blocks specify their language right after the opening delimiter, for example ````markdown`.

The `.code` function specifies the language through the optional `lang` argument, for example `.code {markdown}` or `.code lang:{markdown}`. If omitted, the language is detected automatically.

> **Example 4**
> 
> ```markdown
> .code lang:{typescript}
>     .read {assets/point.ts}
> ```
> 
> ```typescript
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

### Callouts

The optional `callouts` argument attaches numbered markers with explanations to specific lines. It is a [dictionary](dictionary.md) of `line: text` items, where lines are numbered from 1.

> **Example 5**
> 
> ```markdown
> .code callouts:{
>     - 2: Defines the horizontal coordinate.
>     - 5: Takes the two coordinates.
>     - 6: Assigns the horizontal coordinate.
> }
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

### Focused lines

The optional `focus` argument highlights a [range](range.md) of lines, numbered from 1, and dims the others.

> **Example 6**
> 
> ```markdown
> .code focus:{5..8}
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

### Line numbers

Code blocks show line numbers by default. The optional `linenumbers` argument of `.code` turns them off.

> **Example 7**
> 
> ```markdown
> .code linenumbers:{no}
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

In HTML output, focused lines and the callout markers in the code require line numbers. When line numbers are off, the list of callout descriptions still appears below the code, without markers.

### Extending

`.code` is a [primitive](primitives.md), so [extending it](element-styling.md) affects every code block in the document at once, including fenced and indented blocks.

> **Example 8**
> 
> ````markdown
> .extend {code} where:{lang: .lang::equals {javascript}}
>     .super linenumbers:{no}
> 
> ```javascript
> function greet(name) {
>     return `Hello, ${name}!`;
> }
> ```
> ````

## Inline code

Just as `.code` is an alternative to fenced code blocks, **`.codespan {text}`** is an alternative to inline backticks (``text``), which evaluates function calls within its content.