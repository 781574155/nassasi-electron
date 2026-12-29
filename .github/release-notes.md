Nassa 桌面客户端需要联网使用。

| 系统 | 选择文件名以此结尾的安装包 |
| --- | --- |
| Windows 64 位（Intel 或 AMD） | `Windows-x64.msi` |
| macOS（Apple 芯片，如 M1、M2） | `macOS-arm64.dmg` |
| macOS（Intel 处理器） | `macOS-x64.dmg` |

Windows 用户双击 MSI 按提示安装。Mac 用户打开 DMG 后，将 Nassa 拖入“应用程序”文件夹。可在苹果菜单的“关于本机”中查看芯片或处理器型号。

Windows 安装包未使用发布者证书签名。macOS 应用仅使用临时签名，未经 Apple 公证。系统可能提示未知发布者或阻止打开。三个安装包的 SHA-256 校验值见 `SHA256SUMS.txt`。
