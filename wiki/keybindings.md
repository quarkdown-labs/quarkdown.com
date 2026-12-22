# Keybindings

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.keybinding {keys} {platform?}`**  function displays a keyboard shortcut, adapted to the reader’s operating system.

> **Example 1**
> 
> ```markdown
> Press .keybinding {Mod+K} to trigger the action.
> ```
> 
> Press <kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> to trigger the action.

Keys are separated by `+`, `,`, or `-` delimiters.

On macOS, modifier keys are displayed with their native symbols, such as `⌘` for Command.

> In the example above, `Mod` is displayed as `⌘` on macOS, and as `Ctrl` elsewhere. Use it for shortcuts that use Command on macOS and Ctrl on other systems.

## Modifiers

The following modifier names are recognized (case-insensitive):

| Input | Default display | macOS display |
| --- | --- | --- |
| `mod`, `meta` | Ctrl | ⌘ |
| `cmd`, `command` | ⌘ | ⌘ |
| `ctrl`, `control` | Ctrl | ⌃ |
| `alt`, `option` | Alt | ⌥ |
| `shift` | Shift | ⇧ |

Any other key is displayed as written, with its first letter capitalized.

> **Example 2**
> 
> ```markdown
> .keybinding {Cmd+Alt+Tab}
> ```
> 
> <kbd>⌘</kbd>+<kbd>Alt/⌥</kbd>+<kbd>Tab</kbd>

> **Example 3**
> 
> ```markdown
> .keybinding {Alt+F4}
> ```
> 
> <kbd>Alt/⌥</kbd>+<kbd>F4</kbd>

## Literal delimiter keys

Since `+`, `,`, and `-` separate keys, write the following names to display them, or a dot, as keys:

| Literal | Key |
| --- | --- |
| `plus` | `+` |
| `comma` | `,` |
| `dash`, `minus` | `-` |
| `dot`, `period` | `.` |

> **Example 4**
> 
> ```markdown
> .keybinding {Ctrl+plus}
> ```
> 
> <kbd>Ctrl/⌃</kbd>+<kbd>+</kbd>

> **Example 5**
> 
> ```markdown
> .keybinding {Ctrl+dot}
> ```
> 
> <kbd>Ctrl/⌃</kbd>+<kbd>.</kbd>

## Platform

The optional `platform` parameter adapts labels to the reader’s operating system.

| Value | Behavior |
| --- | --- |
| `auto` | Adapts to the reader’s OS (default) |
| `pc` | Always displays Windows/Linux labels |
| `macos` | Always displays macOS symbols |

> **Example 6**
> 
> ```markdown
> .keybinding {Mod+Shift+K} platform:{pc}
> 
> .keybinding {Mod+Shift+K} platform:{macos}
> ```
> 
> <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd><kbd>⌘</kbd>+<kbd>⇧</kbd>+<kbd>K</kbd>