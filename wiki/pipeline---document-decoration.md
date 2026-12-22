# Pipeline - Document decoration

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

> Main packages: [`core.document.decorator`](https://github.com/iamgio/quarkdown/tree/main/quarkdown-core/src/commonMain/kotlin/com/quarkdown/core/document/decorator), [`core.pipeline.stages`](https://github.com/iamgio/quarkdown/tree/main/quarkdown-core/src/commonMain/kotlin/com/quarkdown/core/pipeline/stages)

After [function call expansion](pipeline---function-call-expansion.md), the document’s [type](document-types.md) is known and its bound `DocumentDecorator`, if any, is applied to the AST’s `AstRoot`.

A `DocumentDecorator` transforms the document root by prepending or wrapping implicit, document-type-specific structure.

For example, the `docs` doctype is bound to automatically displaying the navigation sidebar from `_nav.qd`, and the page outline on the other side, on every subdocument.