<!-- begin githubonly -->

<div align="center">
    <picture>
        <source
            media="(prefers-color-scheme: light)"
            srcset="assets/title-light.png" 
            width="700"></source>
        <source
            media="(prefers-color-scheme: dark)"
            srcset="assets/title-dark.png" 
            width="700"></source>
        <img src="assets/title-light.png" alt="Polychromatic Theme">
    </picture>
    <h3>A colour theme, file icon theme and product icon theme for VS Code which supports light and dark mode.</h3>
</div>

<br>

## Installation
Launch VS Code Quick Open (<kbd>Ctrl</kbd>+<kbd>P</kbd>), paste the following command, and press <kbd>Enter</kbd>.

```
ext install ottowolfenden.polychromatic-theme
```

Or open the Extensions tab (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>X</kbd>) and search for "Polychromatic Theme".

Or install from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=ottowolfenden.polychromatic-theme).

Or download the VSIX file from [Releases](https://github.com/ottowolfenden/polychromatic-theme/releases), then run "Extensions: Install from VSIX" in the command palette and select the VSIX file.

<!-- end githubonly -->

## Applying the theme

On first install, the theme should be set automatically, but if this fails, launch the command palette with <kbd>Ctrl</kbd>+<kbd>Shift</kbd><kbd>P</kbd> and search for "Polychromatic Theme: Apply Theme Settings".

Or click Settings in the bottom left corner, then Themes, then "Color Theme", "File Icon Theme" or "Product Icon Theme" to set each theme individually. There is a light and dark colour theme, a colour and monochrome file icon theme and one product icon theme available.

## Screenshots
<img src="screenshots/dark.webp" alt="dark theme">
<img src="screenshots/light.webp" alt="light theme">

## Future Improvements

- The current file icon theme currently has a mix of material symbols icons from [Material Theme Icons](https://github.com/kd3n1z/vsc-material-theme-icons). In future all the file icons will be from [Material Symbols Extended](https://github.com/ottowolfenden/material-symbols-extended). There will be a monochrome file icon theme and colour file icon theme (generated with scripts using SVGs directly from [Material Symbols Extended](https://github.com/ottowolfenden/material-symbols-extended)). Only two themes will be needed as the schema allows for light and dark icons to be defined in the same file.
- The colour theme is currently difficult to maintain as every change must be applied to both, so in future there will be a solution that allows one theme definition to apply to both, and also the ability to override in each theme.

## Credit
- Colour scheme for dark theme originally from [Material Theme](https://github.com/t3dotgg/vsc-material-but-i-wont-sue-you) (specifically Material Theme Darker).
- File icon theme contains icons from [Material Theme Icons](https://github.com/kd3n1z/vsc-material-theme-icons) and  [Material Symbols](https://fonts.google.com/icons), with some modified/replaced.
- Product icon theme uses [Material Symbols Extended](https://github.com/ottowolfenden/material-symbols-extended) which uses [Material Symbols](https://fonts.google.com/icons) (both licensed under the Apache License 2.0).
