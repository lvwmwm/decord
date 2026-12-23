// Module ID: 20910
// Function ID: 20911
// Name: getActionInfo
// Dependencies: [13020, 7143, 6968, 13009, 13899, 20911, 2]
// Exports: getActionInfo

// Module 20910 (getActionInfo)
import Constants from "Constants" /* 13020 */;
import BaseActionInfo from "BaseActionInfo" /* 20911 */;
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
      CircleXIcon = tmp(7143).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6968).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(13009).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13899).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(7143).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
