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
The screenshots below are examples of the theme applied (scaled up so they are easier to view).

<img src="screenshots/2-dark.webp" alt="explorer typescript dark theme">
<img src="screenshots/2-light.webp" alt="explorer typescript light theme">
<img src="screenshots/1-dark.webp" alt="search html in dark theme">
<img src="screenshots/1-light.webp" alt="search html in light theme">

## To do
- Fix theming in new diff view
- Switch to TS as JS is resulting in too many bugs
- Complete new colour theme
- Change colour-theme/src/overrides.json to instead allow a colour definition in base.json as a light-dark pair or a string

## Credit
- Product icon theme and file icon theme use [Material Symbols Extended](https://github.com/ottowolfenden/material-symbols-extended) which uses [Material Symbols](https://fonts.google.com/icons) (both licensed under the Apache License 2.0).
- Colour scheme for dark theme originally from [Material Theme](https://github.com/t3dotgg/vsc-material-but-i-wont-sue-you) (specifically Material Theme Darker).
