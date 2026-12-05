// Module ID: 8465
// Function ID: 8466
// Name: useIsStickerReplyEnabled
// Dependencies: [5130, 5150, 1389, 1071, 7745, 2]
// Exports: computeIsStickerReplyEnabled

// Module 8465 (useIsStickerReplyEnabled)
import Constants from "Constants" /* 1071 */;
import ThreadHooks from "ThreadHooks" /* 7745 */;
import GuildMemberStore from "GuildMemberStore" /* 5130 */;
import PermissionStore from "PermissionStore" /* 5150 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/messages/native/renderer/system_messages/useIsStickerReplyEnabled.tsx");

export function computeIsStickerReplyEnabled(guildId, channel, message, arg3) {
  const currentUser = UserStore.getCurrentUser();
  let tmp2 = null != currentUser;
  if (tmp2) {
    const member = GuildMemberStore.getMember(guildId, currentUser.id);
    let isPending;
    if (member != null) {
      isPending = member.isPending;
    }
    tmp2 = isPending;
  }
  const obj = ThreadHooks;
  const isReadOnlyThread = obj.computeIsReadOnlyThread(channel);
  let canResult = PermissionStore.can(Permissions.SEND_MESSAGES, channel);
  const bot = message.author.bot;
  if (canResult) {
    canResult = !isReadOnlyThread;
  }
  if (canResult) {
    canResult = !tmp2;
  }
  if (canResult) {
    canResult = !bot;
  }
  if (canResult) {
    canResult = arg3;
  }
  return canResult;
}
