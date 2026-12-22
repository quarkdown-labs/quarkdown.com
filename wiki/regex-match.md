# Regex-based styling

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.match {content} {pattern} {replacement}`**  function finds each part of a text that matches a [regular expression](https://regexone.com), and replaces it with new content, such as a highlighted version of the match.

The replacement is a [lambda](lambda.md), which receives the matched text. Existing formatting of the text, such as links and bold text, is preserved.

## Basic example

> **Example 1**
> 
> ```markdown
> .match {Quarkdown takes its name from quarks} pattern:{[Qq]uark(down|s)?}
>     match:
>     ***.match***
> ```
> 
> ***Quarkdown*** takes its name from ***quarks***

The replacement is evaluated once for each match.

> **Example 2**
> 
> Using the implicit `.1` instead of a named parameter:
> 
> ```markdown
> .match {Hello, world} pattern:{world}
>     ***.1***
> ```
> 
> Hello, ***world***

## Chained call

`.match` works naturally in a [chain](syntax-of-a-function-call.md), since `content` is its first parameter.

> **Example 3**
> 
> ```markdown
> .var {greeting} {Hello, world}
> 
> .greeting::match {world}
>     **.1**
> ```
> 
> Hello, **world**

## Inside a function extension

Combined with [element styling](element-styling.md), `.match` applies to the whole document. For example, the following extension highlights certain words in all headings:

> **Example 4**
> 
> ```markdown
> .extend {heading}
>     content:
>     .super
>         .content::match {[Qq]uark(down|s)?}
>             *.1::uppercase*
> 
> ###! Quarkdown takes its name from quarks
> ```
> 
> ### Quarkdown takes its name from quarks