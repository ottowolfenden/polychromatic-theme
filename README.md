<!-- begin githubonly -->

<div align="center">
    <picture>
        <source
            media="(prefers-color-scheme: light)"
            srcset="assets/title/light.png" 
            width="700"></source>
        <source
            media="(prefers-color-scheme: dark)"
            srcset="assets/title/dark.png" 
            width="700"></source>
        <img src="assets/title/light.png" alt="Polychromatic Theme">
    </picture>
    <h3>A colour theme, file icon theme and product icon theme for VS Code.</h3>
</div>

<br>

## Installation
The following are the options for installing Polychromatic Theme (choose one).
- Launch Quick Open (Ctrl + P), paste the following command, and press Enter.

    ```
    ext install ottowolfenden.polychromatic-theme
    ```
- Or open the Extensions tab (Ctrl + Shift + X) and search for "Polychromatic Theme".
- Or install from [Open VSX](https://open-vsx.org/extension/ottowolfenden/polychromatic-theme) (for VSCodium and other VS Code forks). The theme can also be installed from Open VSX via the Extensions tab in VS Code forks.
- Or install from [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=ottowolfenden.polychromatic-theme).
- Or download the latest VSIX file from [Releases](https://github.com/ottowolfenden/polychromatic-theme/releases/latest), then run "Extensions: Install from VSIX" in the command palette and select the VSIX file.
- Or run the following command in a terminal.

    ```bash
    code --install-extension ottowolfenden.polychromatic-theme
    ```

Polychromatic Theme is supported on the web version of VS Code ([vscode.dev](https://vscode.dev/)) and can be installed from the Extensions tab or with the other options above.

<!-- end githubonly -->

## Screenshots
The screenshots below are examples of the light and dark colour theme applied with the colour file icon theme and product icon theme (UI is scaled up in the screenshots).

<img src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/screenshots/1-dark.png" alt="typescript in dark theme">
<img src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/screenshots/1-light.png" alt="typescript in light theme">

<img src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/screenshots/2-dark.png" alt="csharp in dark theme">
<img src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/screenshots/2-light.png" alt="csharp in light theme">

## File icon theme preview
Below are previews of the icons included in the light and dark file icon theme (non-mono versions). Refer to [icon-defs.json](https://github.com/ottowolfenden/polychromatic-theme/blob/main/file-icon-theme/src/icon-defs.json) for how icons are mapped to filenames, file extensions and language IDs (the icons below are in the same order as in the JSON file).

<img src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/previews/dark.webp" alt="file icons preview in dark theme">

<img src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/previews/light.webp" alt="file icons preview in light theme">

## Applying the theme
On first install, the themes should be set automatically, but if this fails, launch the command palette with Ctrl + Shift + P and search for "Polychromatic Theme: Apply Theme Settings". It is recommended to use this command because it also fixes bracket colours in bash and makes other changes which won't be applied if setting themes individually.

To set each theme individually, click Settings in the bottom left corner, then Themes, then "Color Theme", "File Icon Theme" or "Product Icon Theme" and select a theme.

## Themes provided
The full list of themes provided by this extension and the settings values are below. A colour theme sets the colours of the interface and colours of code in the editor. A file icon theme sets the icons representing different files in editor tabs and the explorer, such as the TypeScript icon and the JSON icon. A product icon theme sets the icons in the interface, such as the settings icon in the activity bar and the run button. You can set all or just one of these as described above. Both file icon themes also have light and dark variants, which switch automatically based on whether the colour theme applied is light or dark.
- Color Themes
    - Polychromatic Dark Colour Theme (`polychromatic-dark-colour-theme`)
    - Polychromatic Light Colour Theme (`polychromatic-light-colour-theme`)
- File Icon Themes
    - Polychromatic File Icon Theme (`polychromatic-file-icon-theme`)
    - Polychromatic File Icon Theme Monochrome (`polychromatic-file-icon-theme-mono`)
- Product Icon Themes
    - Polychromatic Product Icon Theme (`polychromatic-product-icon-theme`)

## Contributing
To contribute icons to this project, first submit a PR with the icons in the [Material Symbols Extended](https://github.com/ottowolfenden/material-symbols-extended-legacy) repository. When merged, add icon definitions to [file-icon-theme/src/icon-defs.json](https://github.com/ottowolfenden/polychromatic-theme/blob/main/file-icon-theme/src/icon-defs.json) or [product-icon-theme/src/codicon-mapping.json](https://github.com/ottowolfenden/polychromatic-theme/blob/main/product-icon-theme/src/codicon-mapping.json) depending on whether the icon is for the file icon theme or product icon theme. Finally, run `npm run build` and submit a PR to this repository.

To build the project from source, you must be using Linux, WSL or macOS (scripts have only been tested on Linux) because bash is used. First, install dependencies with `npm i`. Ensure python is installed with `python --version` as it is required for the font manipulation (dependencies are installed dynamically). Then, run `npm run build` to build all themes, or pass `colour`, `file`, `product` in any combination to build the colour, file icon and product icon themes respectively.

To test the extension, run "Debug: Select and Start Debugging" in the command palette (Ctrl + Shift + P) and selecting "Launch Extension".

To package the extension, run `npm run package`. Once packaged, right click on the VSIX generated and select "Install Extension VSIX".


## Notes
- The UI font in the screenshots is Google Sans Flex. It isn't possible to set the UI font via a theme or extension without modifying the VS Code installation and triggering a warning, so I haven't implemented that. To set the font on Linux simply download and install the font ([Google Fonts](https://fonts.google.com/specimen/Google+Sans+Flex?preview.script=Latn)) then run the following command (this works if you aren't using GNOME but `gsettings` must be installed).

    ```bash
    gsettings set org.gnome.desktop.interface font-name 'Google Sans Flex'
    ```
    Setting the font on Windows and macOS is more complex; refer to this Stack Overflow post: [How to change the font of Visual Studio Code's UI?](https://stackoverflow.com/questions/57008558/how-to-change-the-font-of-visual-studio-codes-ui).
- The editor font family used in the screenshots is Consolas which is included in Windows but must be installed on Linux and macOS. Once installed it can be set by adding `"editor.fontFamily": "Consolas"` to settings.json.
- On the first install or when running the "Polychromatic Theme: Apply Theme Settings" command, the settings in [settings.json](https://github.com/ottowolfenden/polychromatic-theme/blob/main/settings.json) (in this project's root) will be applied globally. If you edit these after installation, your changes will persist.
- AI was not used for scripting, icons, text or any other purpose at all in this project.

## Credit
- The product icon theme and file icon theme use [Material Symbols Extended](https://github.com/ottowolfenden/material-symbols-extended-legacy) which uses [Material Symbols](https://fonts.google.com/icons) (both licensed under the Apache License 2.0).
- Colour scheme for dark theme originally from [Material Theme](https://github.com/t3dotgg/vsc-material-but-i-wont-sue-you) (specifically Material Theme Darker).

<br>
<div align="center">
    <img width="9%" src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/icons/red.png">&nbsp;&nbsp;
    <img width="9%" src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/icons/orange.png">&nbsp;&nbsp;
    <img width="9%" src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/icons/yellow.png">&nbsp;&nbsp;
    <img width="9%" src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/icons/green.png">&nbsp;&nbsp;
    <img width="9%" src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/icons/lightblue.png">&nbsp;&nbsp;
    <img width="9%" src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/icons/darkblue.png">&nbsp;&nbsp;
    <img width="9%" src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/icons/purple.png">&nbsp;&nbsp;
    <img width="9%" src="https://github.com/ottowolfenden/polychromatic-theme/raw/HEAD/assets/icons/pink.png">
</div>