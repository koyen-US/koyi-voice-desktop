// 方案：Botkeep 环境变量 INVITE_CODE_1 .. INVITE_CODE_10，各一个一次性邀请码。
// 服务端启动时把哈希种子写入 invites.json（只存哈希），注册成功后 consumeInvite 核销，
// 用过即失效；重启不会复活已用码（已存在记录不覆盖）。
// 接入点（语音版合并后由主代理加进 koyi-chat/server.js，本文件不直接改核心）：
// 在 invites 加载后调用 seedEnvInvites(invites, saveInvites, inviteHash)。
function seedEnvInvites(invites, saveInvites, inviteHash) {
  let changed = false;
  for (let i = 1; i <= 10; i++) {
    const code = (process.env['INVITE_CODE_' + i] || '').trim();
    if (!code) continue;
    const hash = inviteHash(code);
    if (!invites.codes[hash]) {
      invites.codes[hash] = { createdAt: Date.now(), usedAt: 0, usedBy: '', source: 'env' + i };
      changed = true;
    }
  }
  if (changed) { invites.enforce = true; saveInvites(); }
  return changed;
}
module.exports = { seedEnvInvites };
