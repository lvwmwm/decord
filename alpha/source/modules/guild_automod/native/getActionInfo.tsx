// Module ID: 20746
// Function ID: 20747
// Name: getActionInfo
// Dependencies: [12689, 7050, 6875, 12678, 13574, 20747, 2]
// Exports: getActionInfo

// Module 20746 (getActionInfo)
import Constants from "Constants" /* 12689 */;
import BaseActionInfo from "BaseActionInfo" /* 20747 */;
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
      CircleXIcon = tmp(7050).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6875).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12678).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13574).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(7050).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
