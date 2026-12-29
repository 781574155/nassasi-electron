# Nassa 桌面客户端

Nassa 是一个影视创作平台。桌面客户端支持 Windows 和 macOS，让你在独立窗口中使用 Nassa。你可以把创作窗口和剪辑软件并排打开，一边预览画面，一边在 Nassa 中创作。

**[下载桌面客户端](https://github.com/781574155/nassasi-electron/releases/latest)** · [使用网页版](https://www.nassasi.com/) · [反馈问题](https://github.com/781574155/nassasi-electron/issues)

## 系统要求与安装

打开[最新版本发布页](https://github.com/781574155/nassasi-electron/releases/latest)，在 **Assets** 中选择适合你电脑的安装包。

| 操作系统 | 处理器 | 安装包文件名后缀 | 安装方式 |
| --- | --- | --- | --- |
| Windows 10 或 11（64 位） | Intel 或 AMD（x64） | `Windows-x64.msi` | 双击安装包，按向导完成安装 |
| macOS 12 或更高版本 | Apple 芯片（如 M1、M2） | `macOS-arm64.dmg` | 打开磁盘映像，将 Nassa 拖入“应用程序” |
| macOS 12 或更高版本 | Intel | `macOS-x64.dmg` | 打开磁盘映像，将 Nassa 拖入“应用程序” |

当前桌面客户端**不支持 Windows 7、8、8.1、32 位 Windows 以及 macOS 11 或更早版本**。

不确定 Mac 用的是哪种芯片？打开苹果菜单中的 **关于本机**，查看“芯片”或“处理器”一栏。

> 目前 Windows 安装包没有发布者签名，macOS 应用未经 Apple 公证。首次安装或打开时，系统可能显示安全提示或阻止运行。发布页提供了 `SHA256SUMS.txt`，可用于核对下载文件。

## 关于这个仓库

这里维护的是 Nassa 的 Electron 桌面客户端，包括应用窗口、系统图标和各平台的安装包。客户端启动后会加载 Nassa 网页版，**使用时需要联网**。影视创作功能由在线平台提供，平台源码不包含在本仓库中。

## 反馈与贡献

如果你在安装、启动或使用客户端时遇到问题，欢迎[提交 Issue](https://github.com/781574155/nassasi-electron/issues/new)。请附上操作系统、客户端版本、复现步骤和实际看到的结果，方便我们定位问题。

想改进桌面端体验？欢迎提出建议、完善文档或提交 Pull Request。开发环境和本地运行方法见[贡献指南](.github/CONTRIBUTING.md)。
