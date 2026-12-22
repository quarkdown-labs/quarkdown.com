# Pipeline - Tree rewrite

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

> Main packages: [`core.ast.iterator`](https://github.com/iamgio/quarkdown/tree/main/quarkdown-core/src/commonMain/kotlin/com/quarkdown/core/ast/iterator), [`core.pipeline.stages`](https://github.com/iamgio/quarkdown/tree/main/quarkdown-core/src/commonMain/kotlin/com/quarkdown/core/pipeline/stages)

Once the queued function calls have been [expanded](pipeline---function-call-expansion.md) and the document has been [decorated](pipeline---document-decoration.md), the AST is rewritten in place to apply any [show-rules](element-styling.md) via user-defined [extensions](extending-functions.md).

Several built-in nodes, such as [headings](headings.md), are *primitive function-backed*: the stdlib exposes functions whose parameters mirror the node’s properties. Whenever an `.extend` wrapper is registered for that name, every occurrence of the primitive must be routed through the wrapper.

The tree rewrite stage walks the AST depth-first and, for each primitive whose backing function has been extended, replaces the node with an equivalent function call.

As an optimization, the whole stage is skipped when no extension is registered in the document, which is the common case.