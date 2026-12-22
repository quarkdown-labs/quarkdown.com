# Environment

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Quarkdown can read the environment variables of the system that compiles the document, so that the document can adapt to it. For instance, a variable set by your build pipeline can include a version number in the document.

## Reading an environment variable

**`.env {name}`**  returns the value of the environment variable with the given name, or [`none`](none.md) if it is not set.

> **Example 1**
> 
> ```markdown
> This page was compiled with .env {SHELL} as the default shell.
> ```
> 
> This page was compiled with /bin/bash as the default shell.

> **Example 2**
> 
> Since the result may be `none`, you can use [optionality functions](none.md) to handle missing values:
> 
> ```markdown
> .container background:{.env {COLOR}::otherwise {teal}}
>     Hello, world!
> ```
> 
> Hello, world!

## Permissions

Reading environment variables requires the `process` [permission](cli-compiler.md#permissions), which is not granted by default, since variables may contain sensitive information:

```shell
quarkdown c main.qd --allow process
```