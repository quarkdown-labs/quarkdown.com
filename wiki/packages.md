# Packages

> For the complete documentation index, see [llms.txt](https://quarkdown.com/wiki/llms.txt).

A **package**, called an *atom*, is a reusable bundle of Quarkdown sources and assets published by the community, such as a set of functions, a theme, or a project template.

You can browse the official catalog on [Quarkdown Atoms](https://studio.quarkdown.com/atoms).

## Using a package

Reference a package from `.include` with the `@scope/name:version` syntax.

> **Example 1**
> 
> ```markdown
> .include {@atoms/cowsay:1.0.0}
> 
> .cowsay {Hello, Quarkdown!}
> ```
> 
> Hello, Quarkdown!
> 
> 🐄

- `@scope` is the repository the package comes from. `@atoms` is currently the only one.
- `cowsay` is the package name.
- `1.0.0` is the package version. A published version never changes, so your document always gets the same content.

The first time a document references a package, Quarkdown downloads it into your project:

- my-project/

  - @atoms/

    - cowsay/

      - atom.toml
      - main.qd
      - ...
  - main.qd

Installing packages is covered by the `package-install` [permission](cli-compiler.md#permissions), which is granted by default.

### Version control

You can either commit the `@atoms` directory to version control, so that the project compiles without an internet connection, or ignore it, so that packages are downloaded again when needed.

## Publishing a package

See [*Publishing packages*](publishing-packages.md) to set up your own package, and follow the instructions on [`quarkdown-labs/atoms`](https://github.com/quarkdown-labs/atoms) to publish it to the official repository.