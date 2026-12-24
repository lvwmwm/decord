// Module ID: 20927
// Function ID: 20928
// Name: getActionInfo
// Dependencies: [13030, 7145, 6970, 13019, 13909, 20928, 2]
// Exports: getActionInfo

// Module 20927 (getActionInfo)
import Constants from "Constants" /* 13030 */;
import BaseActionInfo from "BaseActionInfo" /* 20928 */;
import size from "module_2" /* 2 */;

const AutomodActionType = Constants.AutomodActionType;
const result = size.fileFinishedImporting("modules/guild_automod/native/getActionInfo.tsx");

export function getActionInfo(actionType, action, triggerType) {
  let CircleXIcon;
  const obj = BaseActionInfo;
  const baseActionInfo = obj.getBaseActionInfo(actionType, action, triggerType);
  let tmp4 = null;
  if (null != baseActionInfo) {
    const obj2 = { icon: CircleXIcon };
    const merged = Object.assign(baseActionInfo);
    if (AutomodActionType.BLOCK_MESSAGE === actionType) {
      CircleXIcon = tmp(7145).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6970).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(13019).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13909).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(7145).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
