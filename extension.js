const vscode = require("vscode");

const settings = {
    "workbench.colorTheme": "polychromatic-dark-colour-theme",
    "workbench.preferredDarkColorTheme": "polychromatic-dark-colour-theme",
    "workbench.preferredLightColorTheme": "polychromatic-light-colour-theme",
    "workbench.preferredHighContrastColorTheme": "polychromatic-dark-colour-theme",
    "workbench.preferredHighContrastLightColorTheme": "polychromatic-light-colour-theme",
    "workbench.iconTheme": "polychromatic-file-icon-theme",
    "workbench.productIconTheme": "polychromatic-product-icon-theme",
    "workbench.shadows": false,
    "workbench.experimental.modernUI": true,
    "workbench.modernUIFrostedGlass": false,
    "window.autoDetectColorScheme": true,
    "workbench.experimental.modernUIEditorTabStyle": "connected"
};

const applySettings = async () => {
    const config = vscode.workspace.getConfiguration();
    await Promise.all(
        Object.entries(settings).map(([key, val]) =>
            config.update(key, val, vscode.ConfigurationTarget.Global)
        )
    );
    vscode.window.showInformationMessage(
        `Polychromatic theme set as the colour theme, file icon theme and product icon theme. ` +
            `To apply again later, run "Polychromatic Theme: Apply Theme Settings"`
    );
};

module.exports = {
    activate: async ctx => {
        const installedBefore = ctx.globalState.get("installedBefore");
        if (!installedBefore) {
            await applySettings();
            await ctx.globalState.update("installedBefore", true);
        }
        ctx.subscriptions.push(
            vscode.commands.registerCommand("polychromaticTheme.applySettings", applySettings)
        );
    }
};
