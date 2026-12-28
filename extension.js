const vscode = require("vscode");
const settingsJson = require("./settings.json");

const [globalSettings, langSettings] = [
    ([_, v]) => typeof v !== "object",
    ([k, v]) => typeof v === "object" && /\[.+\]/.test(k)
].map(f => Object.fromEntries(Object.entries(settingsJson).filter(f)));

const applySettings = async () => {
    const config = vscode.workspace.getConfiguration();
    await Promise.all([
        ...Object.entries(globalSettings).map(([key, val]) =>
            config.update(key, val, vscode.ConfigurationTarget.Global)
        ),
        ...Object.entries(langSettings).flatMap(([langId, settings]) =>
            Object.entries(settings).map(([key, val]) =>
                vscode.workspace
                    .getConfiguration(undefined, { languageId: langId.slice(1, -1) })
                    .update(key, val, vscode.ConfigurationTarget.Global, true)
            )
        )
    ]);
    vscode.window.showInformationMessage(`Applied Polychromatic Theme settings successfully.`);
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
