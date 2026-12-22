# Dictionary

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

A dictionary associates keys with values, such as names with phone numbers. Each key appears only once. Keys are always text, while values can be of any type.

The dictionary syntax resembles YAML and uses Markdown lists:

```yaml
- key1: value1
- key2: value2
- key3: value3
```

Since the same list could also be read as a plain [iterable](iterable.md), wrap it in the **`.dictionary`** function to make it explicitly a dictionary, when a function accepts both.

> **Example 1**
> 
> [`.foreach`](loops.md) accepts both iterables and dictionaries, so we explicitly create a dictionary to iterate over key-value pairs, and [destructure](destructuring.md) them into separate variables.
> 
> ```markdown
> .var {mydictionary}
>     .dictionary
>         - key1: value1
>         - key2: value2
>         - key3: value3
> 
> .foreach {.mydictionary}
>     key value:
>     **.key**: .value
> ```
> 
> **key1**: value1
> 
> **key2**: value2
> 
> **key3**: value3

Dictionaries can be nested, as in [`.localization`](localization.md#creating-your-own-localized-strings):

```yaml
- English:
  - greeting: Hello
  - food: Fish and chips
- Italian:
  - greeting: Ciao
  - food: Pasta
```

The colon before a nested dictionary is optional:

```yaml
- English
  - greeting: Hello
  - food: Fish and chips
- Italian
  - greeting: Ciao
  - food: Pasta
```

An empty dictionary can be created via **`.emptydictionary`**.

## Operations

To retrieve the value of a key, use `.get`, which returns [`none`](none.md) if the key is not present, or a fallback set via `orelse`:

```markdown
.mydictionary::get {key1}

.mydictionary::get {missing} orelse:{default}
```

A dictionary can also be passed to any function that accepts an [iterable](iterable.md#operations), where it is treated as an iterable of key-value pairs.

For a complete list of dictionary functions, see the [Dictionary documentation](https://quarkdown.com/docs/quarkdown-stdlib/com.quarkdown.stdlib.module.Dictionary).