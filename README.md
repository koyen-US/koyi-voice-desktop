# Koyi Voice 桌面版

chat.koyi.uk 语音聊天桌面版：Windows 单文件 exe / macOS dmg / Linux AppImage（Electron 壳）。
Built with Muse (Meta AI).

## 下载
Releases 里下载对应系统文件：`KoyiVoice.exe`（Windows，首次弹 SmartScreen 点「仍要运行」）、`KoyiVoice-mac.dmg`（macOS，未签名需右键打开）、`KoyiVoice-linux.AppImage`（Linux，chmod +x 后运行）。

## 构建
公开仓 GitHub Actions 三平台（windows/macos/ubuntu，公开仓免费）自动打包并发布到 Releases。
本地：`npm install && npm run dist`。

## 说明
- 账号与网页版共用：用户名 + 2FA，无密码；7 天未登录自动销毁（同网页版规则）。
- 麦克风权限只授予 chat.koyi.uk；语音走 WebRTC，服务器只做信令。
