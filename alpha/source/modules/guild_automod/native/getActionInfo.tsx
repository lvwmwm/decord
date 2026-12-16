// Module ID: 20751
// Function ID: 20752
// Name: getActionInfo
// Dependencies: [12691, 7050, 6875, 12680, 13576, 20752, 2]
// Exports: getActionInfo

// Module 20751 (getActionInfo)
import Constants from "Constants" /* 12691 */;
import BaseActionInfo from "BaseActionInfo" /* 20752 */;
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
      CircleXIcon = tmp(12680).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13576).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(7050).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
