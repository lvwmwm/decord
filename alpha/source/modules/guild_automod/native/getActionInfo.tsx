// Module ID: 20521
// Function ID: 20522
// Name: getActionInfo
// Dependencies: [12524, 6974, 6799, 12513, 13454, 20522, 2]
// Exports: getActionInfo

// Module 20521 (getActionInfo)
import Constants from "Constants" /* 12524 */;
import BaseActionInfo from "BaseActionInfo" /* 20522 */;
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
      CircleXIcon = tmp(6974).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6799).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12513).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13454).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(6974).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
