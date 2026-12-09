// Module ID: 20473
// Function ID: 20474
// Name: getActionInfo
// Dependencies: [12481, 6940, 6765, 12470, 13411, 20474, 2]
// Exports: getActionInfo

// Module 20473 (getActionInfo)
import Constants from "Constants" /* 12481 */;
import BaseActionInfo from "BaseActionInfo" /* 20474 */;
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
      CircleXIcon = tmp(6940).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6765).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12470).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13411).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(6940).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
