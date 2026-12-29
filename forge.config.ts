import path from "node:path";

import type { ForgeConfig } from "@electron-forge/shared-types";

const appIcon = "logo.ico";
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
  },
  rebuildConfig: {
    force: true,
  },
  makers: [
    {
      name: "@electron-forge/maker-wix",
      config: {
        name: appName,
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
