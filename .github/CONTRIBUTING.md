# 参与 Nassa 桌面端开发

桌面端使用 Electron 加载 [Nassa 网页版](https://www.nassasi.com/)。窗口和应用生命周期由 [electron.js](../electron.js) 管理，安装包配置见 [forge.config.ts](../forge.config.ts)。

## 本地运行

使用 Node.js 22 和 pnpm 10，在仓库根目录运行以下命令。

```bash
pnpm install --frozen-lockfile
pnpm dev
```

提交 Pull Request 时，请说明改动解决了什么问题、测试过的系统和验证步骤。如果涉及窗口或安装界面，欢迎附上截图。

## 构建安装包

在目标系统上运行 `pnpm package`，生成的 MSI 或 DMG 位于 `out/make/`。

Windows 打包需要 WiX Toolset 3.14。使用 Chocolatey 的开发者可以在 PowerShell 中运行以下命令。

```powershell
choco install wixtoolset --version=3.14.1 -y
```

如果找不到 `light.exe` 或 `candle.exe`，请检查 `WIX` 环境变量是否指向 WiX 安装目录，并确认 `PATH` 包含该目录下的 `bin` 文件夹。默认路径为 `C:\Program Files (x86)\WiX Toolset v3.14\bin`。

## 发布版本

维护者在要发布的提交上创建并推送版本标签。例如，发布 1.0.1 时运行以下命令。

```bash
git tag v1.0.1
git push origin v1.0.1
```

推送以 `v` 开头的新标签会触发[发布工作流](workflows/release.yml)。三个安装包全部通过检查后，GitHub Actions 会自动发布 GitHub Release，并附上 `SHA256SUMS.txt`。

使用 `v主版本.次版本.修订号` 格式时，工作流会在构建时将版本号写入 `package.json`，无需手动提交版本号。对于 `vnightly` 这类标签，安装包沿用仓库中 `package.json` 的版本号。
