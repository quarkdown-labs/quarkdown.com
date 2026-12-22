# Slides configuration

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.slides`**  function changes the behavior of `slides` documents, such as the animation between slides. All of its parameters are **optional**:

```markdown
.slides transition:{zoom} speed:{fast} controls:{no}
```

| Parameter | Description | Accepts | Default |
| --- | --- | --- | --- |
| `center` | Whether the content of each slide is vertically centered. | [`Boolean`](boolean.md) | Depends on the layout theme |
| `controls` | Whether navigation arrows are displayed. | [`Boolean`](boolean.md) | `yes` |
| `speakernotes` | Whether [speaker notes](slides-speaker-notes.md) are displayed to the audience, outside of the speaker view. | [`Boolean`](boolean.md) | `no` |
| `transition` | Animation between slides. | `none`, `fade`, `slide`, `zoom` | `slide` |
| `speed` | Speed of the animation between slides. Has no effect if `transition` is not set. | `default`, `fast`, `slow` | `default` |