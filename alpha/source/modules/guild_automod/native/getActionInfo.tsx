// Module ID: 20784
// Function ID: 20785
// Name: getActionInfo
// Dependencies: [12860, 7047, 6872, 12849, 13737, 20785, 2]
// Exports: getActionInfo

// Module 20784 (getActionInfo)
import Constants from "Constants" /* 12860 */;
import BaseActionInfo from "BaseActionInfo" /* 20785 */;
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
      CircleXIcon = tmp(7047).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6872).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12849).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13737).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(7047).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
