Nassa 桌面客户端需要联网使用。

| 操作系统 | 处理器 | 安装包文件名后缀 |
| --- | --- | --- |
| Windows 10 或 11（64 位） | Intel 或 AMD（x64） | `Windows-x64.msi` |
| macOS 12 或更高版本 | Apple 芯片（如 M1、M2） | `macOS-arm64.dmg` |
| macOS 12 或更高版本 | Intel | `macOS-x64.dmg` |

当前桌面客户端**不支持 Windows 7、8、8.1、32 位 Windows 以及 macOS 11 或更早版本**。

Windows 用户双击 MSI 按提示安装。Mac 用户打开 DMG 后，将 Nassa 拖入“应用程序”文件夹。可在苹果菜单的“关于本机”中查看芯片或处理器型号。

Windows 安装包未使用发布者证书签名。macOS 应用仅使用临时签名，未经 Apple 公证。系统可能提示未知发布者或阻止打开。三个安装包的 SHA-256 校验值见 `SHA256SUMS.txt`。
