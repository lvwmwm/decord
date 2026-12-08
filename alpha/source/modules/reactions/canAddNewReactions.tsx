// Module ID: 8421
// Function ID: 8422
// Name: canAddNewReactions
// Dependencies: [6025, 5121, 1071, 2]
// Exports: default

// Module 8421 (canAddNewReactions)
import Constants from "Constants" /* 1071 */;
import GuildVerificationStore from "GuildVerificationStore" /* 6025 */;
import PermissionStore from "PermissionStore" /* 5121 */;
import size from "module_2" /* 2 */;

const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/reactions/canAddNewReactions.tsx");

export default (getGuildId) => {
  const guildId = getGuildId.getGuildId();
  const canChatInGuildResult = (null != guildId && GuildVerificationStore.canChatInGuild(guildId) && PermissionStore.can(Permissions.ADD_REACTIONS, getGuildId) || getGuildId.isPrivate()) && !getGuildId.isSystemDM();
  return canChatInGuildResult;
};
