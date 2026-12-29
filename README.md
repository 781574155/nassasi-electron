# Nassa

[下载最新版本](https://github.com/781574155/nassasi-electron/releases/latest)

Windows 64 位用户选择 `Windows-x64.msi`。Mac 用户可在“关于本机”中查看机型，Apple 芯片选择 `macOS-arm64.dmg`，Intel 处理器选择 `macOS-x64.dmg`。

## 发布新版本

在要发布的提交上创建并推送新标签，例如：

```bash
git tag v1.0.1
git push origin v1.0.1
```

推送以 `v` 开头的新标签后，[GitHub Actions](https://github.com/781574155/nassasi-electron/actions/workflows/release.yml) 会自动构建并校验三个安装包。全部通过后，工作流会将安装包和 `SHA256SUMS.txt` 发布到对应标签的 GitHub Release。

建议使用 `v主版本.次版本.修订号`。工作流会在构建时将标签中的版本号写入 `package.json`，无需手动修改或提交版本号。对于 `vnightly` 这类不含标准版本号的标签，安装包沿用仓库中 `package.json` 的版本号。

## Windows 本地打包

An unhandled rejection has occurred inside Forge:
Error: Could not find light.exe or candle.exe

choco install wixtoolset --version=3.14.0 -y --force
将C:\Program Files (x86)\WiX Toolset v3.14\bin加到PATH中
在Powershell中运行pnpm package
