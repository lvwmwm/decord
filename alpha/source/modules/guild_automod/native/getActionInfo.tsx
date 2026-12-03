// Module ID: 20508
// Function ID: 20509
// Name: getActionInfo
// Dependencies: [12271, 6882, 6708, 12260, 13206, 20509, 2]
// Exports: getActionInfo

// Module 20508 (getActionInfo)
import Constants from "Constants" /* 12271 */;
import BaseActionInfo from "BaseActionInfo" /* 20509 */;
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
      CircleXIcon = tmp(6882).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6708).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12260).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13206).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(6882).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
