# Slides speaker notes

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

Speaker notes help you remember talking points while presenting. They are visible to you, but not to the audience.

The **`.speakernote`** function adds a note to the current slide. The note can contain any content, and a slide can have multiple notes.

```markdown
.speakernote
  This is a **speaker note** for the current slide.
```

<img src="media/speaker-view@1826289516.png" alt="image" width="1000.0px" />

Notes are displayed only in the **speaker view**, a separate window that you open by pressing **`S`** during the presentation.

> The speaker view requires the presentation to be served by the [webserver](cli-webserver.md), as with [live preview](cli-options.md#preview-and-watch).

### Outside speaker view

Notes can also be displayed on the slides themselves, including in PDF output, via `.slides speakernotes:{yes}` (see [Slides configuration](slides-configuration.md)). This is useful to share a presentation along with its notes.

- HTML:

  <img src="media/notes-html@1909561832.png" alt="Notes in regular presentation" width="1000.0px" />

- 

- PDF:

  <img src="media/notes-pdf@-1554903971.png" alt="Notes in PDF" width="1000.0px" />