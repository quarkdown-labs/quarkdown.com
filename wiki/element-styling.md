# Element styling

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

You can change how every element of a kind looks, such as all headings or all links, from a single place.
If you’ve used Typst, this is similar to its `#show` rules. It works through [function extensions](extending-functions.md), so you can customize not only the appearance of elements, but also their behavior and content.

Several Markdown elements, such as headings, are produced by a function called their *primitive*: `#`, `##`, and so on are produced by the `.heading` primitive.
By [extending](extending-functions.md) a primitive, you intercept every heading of the document, including those written with `#`.
Within the extension, `.super` produces the original element, optionally with different arguments.

> For a full list of primitives, see [*Primitive functions*](primitives.md).

> **Example 1**
> 
> ```markdown
> .extend {heading}
>     .super background:{red}
> 
> ## This is red
> ```
> 
> ## This is red

> For a list of styling properties supported by most primitives, see [*Styling properties*](element-styling-properties.md).

## Conditional styling

The `where` parameter allows you to apply styling conditionally based on the arguments of the original function call.

> **Example 2**
> 
> ```markdown
> .extend {heading} where:{depth: .depth::equals {2}}
>     .super background:{red}
> 
> ## This is red (depth 2)
> 
> ### This is not red (depth 3)
> ```
> 
> ## This is red
> 
> ### This is not red

Any argument of the intercepted call can be used in the condition, for example [cross-reference identifiers](cross-references.md) via `ref`:

> **Example 3**
> 
> ```markdown
> .extend {math} where:{ref: .ref::startswith {einstein}}
>     .super foreground:{skyblue} fontsize:{larger}
> 
> $ E=mc^2 $ {#einstein-relativity}
> 
> $ F=ma $
> ```
> 
> $$E=mc^2$$
> 
> $$F=ma$$

## Content changes

Intercepted arguments can also be modified before passing them to `.super`. A common use case is transforming the content of an element.

> **Example 4**
> 
> Here we add an [icon](icons.md) to all external links. Note that [body arguments](syntax-of-a-function-call.md#the-body-argument) work with `.super` normally.
> 
> ```markdown
> .extend {link} where:{url: .url::startswith {https://quarkdown.com}::not}
>     content:
>     .super
>         .content .icon {box-arrow-up-right}
> 
> Check out the [docs](https://quarkdown.com/docs)
> and the [repo](https://github.com/iamgio/quarkdown)
> ```
> 
> Check out the [docs](https://quarkdown.com/docs) and the [repo ](https://github.com/iamgio/quarkdown)

## Pattern matching

The **`.match {content} {pattern} {replacement}`**  function replaces each part of `content` that matches the regular expression `pattern` with `replacement`.
Combined with an extension, it can highlight specific words throughout the document. See [*Regex-based styling*](regex-match.md) for more.

> **Example 5**
> 
> ```markdown
> .extend {paragraph}
>     content:
>     .super
>         .content::match {[Qq]uark(down|s)?}
>             ***.1***
> 
> Quarkdown takes its name from quarks
> ```
> 
> ***Quarkdown*** takes its name from ***quarks***