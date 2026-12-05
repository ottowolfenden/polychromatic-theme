const vscode = require("vscode");

const settings = {
    "workbench.colorTheme": "polychromatic-dark-colour-theme",
    "workbench.preferredDarkColorTheme": "polychromatic-dark-colour-theme",
    "workbench.preferredLightColorTheme": "polychromatic-light-colour-theme",
    "workbench.iconTheme": "polychromatic-file-icon-theme",
    "workbench.productIconTheme": "polychromatic-product-icon-theme",
    "workbench.shadows": false
};

module.exports = {
    activate: async context => {
        if (context.globalState.get("configured")) return;
        const config = vscode.workspace.getConfiguration();
        await Promise.all(
            Object.entries(settings).map(([key, val]) =>
                config.update(key, val, vscode.ConfigurationTarget.Global)
            )
        );
        await context.globalState.update("configured", true);
    }
};
