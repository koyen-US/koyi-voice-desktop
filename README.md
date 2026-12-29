# Koyi Voice 桌面版

chat.koyi.uk 语音聊天桌面版：Windows 单文件 exe / macOS dmg / Linux AppImage（Electron 壳）。
Built with Muse (Meta AI).

## 下载
Releases 里下载对应系统文件：`KoyiVoice.exe`（Windows，首次弹 SmartScreen 点「仍要运行」）、`KoyiVoice-mac.dmg`（macOS，未签名需右键打开）、`KoyiVoice-linux.AppImage`（Linux，chmod +x 后运行）。

## 注册：邀请码（一次性）
- 服务端 Botkeep 环境变量 `INVITE_CODE_1` … `INVITE_CODE_10`，共 10 个变量，
  每个填一个邀请码（如 `KOYI-XXXX-XXXX`），**一个码只能注册一次**，用后失效。
- 机制复用 koyi-chat 现有邀请码：只存 SHA-256 哈希、注册预留、确认后核销。
- 接入代码见 `server-patch/invite-env10.js`（语音网页版合并后加进 server.js）。
- 备选：不设变量时，管理员也可在聊天室面板生成一次性码（现有功能）。
- 邀请码不要写进仓库/代码，只放 Botkeep 环境变量，发给谁由站长决定。

## 构建
公开仓 GitHub Actions 三平台（windows/macos/ubuntu，公开仓免费）自动打包并发布到 Releases。
本地：`npm install && npm run dist`。

## 说明
- 账号与网页版共用：用户名 + 2FA，无密码；7 天未登录自动销毁（同网页版规则）。
- 麦克风权限只授予 chat.koyi.uk；语音走 WebRTC，服务器只做信令。
