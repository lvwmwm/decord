// Module ID: 20826
// Function ID: 20827
// Name: getActionInfo
// Dependencies: [12787, 7075, 6900, 12776, 13665, 20827, 2]
// Exports: getActionInfo

// Module 20826 (getActionInfo)
import Constants from "Constants" /* 12787 */;
import BaseActionInfo from "BaseActionInfo" /* 20827 */;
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
      CircleXIcon = tmp(7075).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6900).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12776).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13665).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(7075).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
