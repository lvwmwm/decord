// Module ID: 20587
// Function ID: 20588
// Name: getActionInfo
// Dependencies: [12339, 6949, 6774, 12328, 13274, 20588, 2]
// Exports: getActionInfo

// Module 20587 (getActionInfo)
import Constants from "Constants" /* 12339 */;
import BaseActionInfo from "BaseActionInfo" /* 20588 */;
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
      CircleXIcon = tmp(6949).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6774).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12328).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13274).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(6949).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
