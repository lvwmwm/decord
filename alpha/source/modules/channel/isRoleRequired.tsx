// Module ID: 6754
// Function ID: 6755
// Name: isRoleRequired
// Dependencies: [5071, 1082, 5155, 1083, 2]
// Exports: default

// Module 6754 (isRoleRequired)
import Constants from "Constants" /* 1082 */;
import BigFlagUtilsAll from "BigFlagUtils" /* 1083 */;
import ChannelRecord from "ChannelRecord" /* 5071 */;
import PermissionUtilsAll from "PermissionUtils" /* 5155 */;
import size from "module_2" /* 2 */;

const set = ChannelRecord.GUILD_NON_CATEGORY_CHANNEL_TYPES;
const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/channel/isRoleRequired.tsx");

export default function isRoleRequired(guild_id) {
  if (null == guild_id) {
    return false;
  } else {
    if (null != guild_id.guild_id) {
      if (set.has(tmp9)) {
        if (guild_id.isGuildVocal()) {
          const obj = PermissionUtilsAll;
          if (!obj.canEveryoneRole(Permissions.CONNECT, guild_id)) {
            return true;
          }
        }
        let hasItem = null != tmp4;
        if (hasItem) {
          const obj2 = BigFlagUtilsAll;
          hasItem = obj2.has(tmp4.deny, Permissions.VIEW_CHANNEL);
        }
        return hasItem;
      }
    }
    return false;
  }
};
