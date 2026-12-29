# Nassa

[下载最新版本](https://github.com/781574155/nassasi-electron/releases/latest)

Windows 64 位用户选择 `Windows-x64.msi`。Mac 用户可在“关于本机”中查看机型，Apple 芯片选择 `macOS-arm64.dmg`，Intel 处理器选择 `macOS-x64.dmg`。

## 发布新版本

1. 更新 `package.json` 的 `version`，将改动推送到 `master`。
2. 在 GitHub 的 **Actions → Build release → Run workflow** 中选择 `master` 并运行。
3. 三个安装包通过检查后，工作流会生成以 `v` 加版本号命名的 Release 草稿，并附上 `SHA256SUMS.txt`。在 **Releases** 中核对附件和说明，点击 **Publish release** 发布。

## Windows 本地打包

An unhandled rejection has occurred inside Forge:
Error: Could not find light.exe or candle.exe

choco install wixtoolset --version=3.14.0 -y --force
将C:\Program Files (x86)\WiX Toolset v3.14\bin加到PATH中
在Powershell中运行pnpm package
