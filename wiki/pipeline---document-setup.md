# Pipeline - Document setup

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

> Main package: [`core.pipeline.stages`](https://github.com/iamgio/quarkdown/tree/main/quarkdown-core/src/commonMain/kotlin/com/quarkdown/core/pipeline/stages)

Before [function call expansion](pipeline---function-call-expansion.md) runs on the document’s own AST, the document setup stage collects every `_setup.qd` file along the path from the project root down to the current document’s directory (outermost first).

For each one, it expands an automatic `.include` and prepends its output to the AST.