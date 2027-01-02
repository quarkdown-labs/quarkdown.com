# Encoding

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.encode {string} {format}`**  and **`.decode {string} {format}`**  functions convert strings to and from common text encodings.

Supported formats:

- `base64`: standard Base64 over UTF-8 bytes.
- `base64url`: URL- and filename-safe Base64 over UTF-8 bytes.
- `hex`: lowercase hexadecimal over UTF-8 bytes (decoding is case-insensitive).
- `url`: URL percent-encoding (spaces become `%20`).

> **Example 1**
> 
> ```markdown
> .encode {Hello, world!} format:{base64}
> 
> .decode {SGVsbG8sIHdvcmxkIQ==} format:{base64}
> ```
> 
> SGVsbG8sIHdvcmxkIQ==
> 
> Hello, world!

Both functions support [chaining](syntax-of-a-function-call.md#chaining-calls):

> **Example 2**
> 
> ```markdown
> .var {text} {Hello, world!}
> 
> .text::encode {base64url}::decode {base64url}
> ```
> 
> Hello, world!