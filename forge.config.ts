import { execFileSync } from "node:child_process";
import path from "node:path";

import type { ForgeConfig } from "@electron-forge/shared-types";

const appIcon = process.platform === "darwin" ? "logo.icns" : "logo.ico";
const appName = "Nassa";
const manufacturer = "Nassa";
const wixZhCnLocalization = path.join(process.env.WIX || "", "SDK", "wixui", "WixUI_zh-CN.wxl");

const removeWixInstallScopeSuffix = (creator: { wixTemplate: string }) => {
  creator.wixTemplate = creator.wixTemplate
    .replace('Name = "{{ApplicationName}} (Machine - MSI)"', 'Name = "{{ApplicationName}}"')
    .replace(
      '<Property Id="VisibleProductName" Value="{{ApplicationName}} (Machine)" />',
      '<Property Id="VisibleProductName" Value="{{ApplicationName}}" />',
    )
    .replace('Value="{{ApplicationName}} (User)">', 'Value="{{ApplicationName}}">')
    .replace('Value="{{ApplicationName}} (User - MSI)">', 'Value="{{ApplicationName}}">');
};

const config: ForgeConfig = {
  packagerConfig: {
    name: appName,
    icon: appIcon,
    ignore: [/^\/\.github(?:\/|$)/],
  },
  hooks: {
    postPackage: async (_, { platform, outputPaths }) => {
      if (platform !== "darwin") return;
      // Re-sign the renamed Electron bundle for Apple silicon without a Developer ID.
      for (const dir of outputPaths) {
        const bundle = path.join(dir, `${appName}.app`);
        execFileSync("codesign", ["--force", "--deep", "--sign", "-", bundle]);
      }
    },
  },
  rebuildConfig: {
    force: true,
  },
  makers: [
    {
      name: "@electron-forge/maker-wix",
      config: {
        name: appName,
        arch: "x64",
        upgradeCode: "FA97A0C2-D8E2-4CF1-828C-D404FA082256",
        cultures: "zh-cn",
        language: 2052,
        manufacturer,
        shortcutName: appName,
        programFilesFolderName: appName,
        icon: appIcon,
        beforeCreate: removeWixInstallScopeSuffix,
        ui: {
          chooseDirectory: true,
          localizations: [wixZhCnLocalization],
        },
      },
    },
    {
      name: "@electron-forge/maker-dmg",
      config: {
        name: appName,
        icon: "logo.icns",
        format: "ULFO",
      },
    },
  ],
};

export default config;
