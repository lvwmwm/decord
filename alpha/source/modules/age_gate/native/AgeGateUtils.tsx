// Module ID: 11055
// Function ID: 11056
// Name: age_gate/AgeGateUtils
// Dependencies: [5075, 5136, 1389, 1071, 1381, 7691, 2]
// Exports: shouldNSFWGateGuild

// Module 11055 (age_gate/AgeGateUtils)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import GuildStore from "GuildStore" /* 5075 */;
import PermissionStore from "PermissionStore" /* 5136 */;
import UserStore from "UserStore" /* 1389 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let tmp;
const AgeRestrictedContentSettingsUtils = tmp(7691);
({ GuildNSFWContentLevel: hasOwnProperty, Permissions: metroRequire } = Constants);
const result = size.fileFinishedImporting("modules/age_gate/native/AgeGateUtils.tsx");

export function shouldNSFWGateGuild(guildId) {
  const obj = PlatformUtils;
  if (obj.isIOS()) {
    const guild = GuildStore.getGuild(guildId);
    const currentUser = UserStore.getCurrentUser();
    if (null != guild) {
      if (null != currentUser) {
        let tmp11 = guild.nsfwLevel === hasOwnProperty.AGE_RESTRICTED || guild.nsfwLevel === tmp10.EXPLICIT;
        let nsfwAllowed = currentUser.nsfwAllowed;
        const tmp9 = PermissionStore.can(metroRequire.ADMINISTRATOR, guild) || PermissionStore.can(metroRequire.MANAGE_GUILD, guild) || PermissionStore.can(metroRequire.KICK_MEMBERS, guild) || PermissionStore.can(metroRequire.BAN_MEMBERS, guild);
        if (nsfwAllowed) {
          const tmpResult = AgeRestrictedContentSettingsUtils;
          nsfwAllowed = tmpResult.getViewNsfwGuildsOrDefault();
        }
        let tmp12 = !tmp9;
        if (tmp12) {
          if (tmp11) {
            tmp11 = !nsfwAllowed;
          }
          tmp12 = tmp11;
        }
        return tmp12;
      }
    }
    return false;
  } else {
    return false;
  }
}
