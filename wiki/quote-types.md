# Quote types

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

A blockquote that begins with `Tip:`, `Note:`, `Warning:`, or `Important:` becomes an alert of that type, styled accordingly. The prefix is replaced by a label, which depends on the theme.

> **Example 1**
> 
> ```markdown
> > Note: Some useful information to keep in mind.
> ```
> 
> > Some useful information to keep in mind.

For compatibility with GitHub, the `[!NOTE]`, `[!TIP]`, `[!WARNING]`, and `[!IMPORTANT]` syntax is also supported.

> **Example 2**
> 
> ```markdown
> > [!NOTE]
> > Some useful information to keep in mind.
> ```
> 
> > Some useful information to keep in mind.

If the document language is set via [`.doclang`](document-metadata.md) and supported, the label is displayed in that language, styled according to the layout theme.

<img src="media/minimal-theme@-1291013168.png" alt="Minimal theme" width="550.0px" />
Localized prefix in the ‘minimal’ layout theme

<img src="media/latex-theme@2113728831.png" alt="Latex theme" width="650.0px" />
Localized prefix in the ‘latex’ layout theme

> [Boxes](box.md) are an alternative way to display alerts, with a title and more customization options.