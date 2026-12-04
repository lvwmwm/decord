// Module ID: 20580
// Function ID: 20581
// Name: getActionInfo
// Dependencies: [12338, 6947, 6772, 12327, 13273, 20581, 2]
// Exports: getActionInfo

// Module 20580 (getActionInfo)
import Constants from "Constants" /* 12338 */;
import BaseActionInfo from "BaseActionInfo" /* 20581 */;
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
      CircleXIcon = tmp(6947).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6772).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12327).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13273).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(6947).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
