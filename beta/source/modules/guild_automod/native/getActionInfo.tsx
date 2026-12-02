// Module ID: 20015
// Function ID: 20016
// Name: getActionInfo
// Dependencies: [12588, 7342, 7204, 12577, 13516, 20016, 2]
// Exports: getActionInfo

// Module 20015 (getActionInfo)
import Constants from "Constants" /* 12588 */;
import BaseActionInfo from "BaseActionInfo" /* 20016 */;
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
      CircleXIcon = tmp(7342).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(7204).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12577).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13516).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(7342).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
