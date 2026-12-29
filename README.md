# mac的安装问题

mac提示“已损坏，无法打开。 您应该将它移到废纸篓”

`sudo xattr -r -d com.apple.quarantine /Applications/DiTing.app`

参考：https://zhuanlan.zhihu.com/p/135948430

# windows的打包问题

An unhandled rejection has occurred inside Forge:
Error: Could not find light.exe or candle.exe

choco install wixtoolset --version=3.14.0 -y --force
将C:\Program Files (x86)\WiX Toolset v3.14\bin加到PATH中
在Powershell中运行pnpm package
