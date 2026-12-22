# Float

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

The **`.float {alignment}`** function moves content to one side, and lets the following content wrap around it, as is common with images within text.

The `alignment` parameter is the side to move the content to: `start` (left, in left-to-right languages) or `end`.

> **Example 1**
> 
> ```markdown
> .float {start}
>     !(70%)[Icon](assets/icon.svg)
> 
> .loremipsum
> ```
> 
> <img src="media/icon@1362491462.svg" alt="Icon" width="70.0%" />
> 
> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam aliquet ut erat nec suscipit. Mauris vitae massa eu leo molestie ullamcorper. Fusce ornare neque quis faucibus laoreet. Pellentesque mauris sapien, pretium sed leo vitae, aliquam suscipit dolor. Aenean egestas congue rutrum. Nunc eget eros eu justo fringilla lobortis efficitur non est. In ultrices lectus ac iaculis cursus. Phasellus at luctus nibh, non porttitor ex. Vestibulum ligula metus, dignissim ac nisi non, tristique hendrerit purus.

Besides images, any content can float.

> **Example 2**
> 
> ```markdown
> .float {end}
>     .box {Hello} type:{warning}
>         Floating!
> 
> .loremipsum
> ```
> 
> > **Hello**
> > 
> > Floating!
> 
> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam aliquet ut erat nec suscipit. Mauris vitae massa eu leo molestie ullamcorper. Fusce ornare neque quis faucibus laoreet. Pellentesque mauris sapien, pretium sed leo vitae, aliquam suscipit dolor. Aenean egestas congue rutrum. Nunc eget eros eu justo fringilla lobortis efficitur non est. In ultrices lectus ac iaculis cursus. Phasellus at luctus nibh, non porttitor ex. Vestibulum ligula metus, dignissim ac nisi non, tristique hendrerit purus.