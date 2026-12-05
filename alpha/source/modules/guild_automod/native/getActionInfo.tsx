// Module ID: 20349
// Function ID: 20350
// Name: getActionInfo
// Dependencies: [12391, 6922, 6747, 12380, 13333, 20350, 2]
// Exports: getActionInfo

// Module 20349 (getActionInfo)
import Constants from "Constants" /* 12391 */;
import BaseActionInfo from "BaseActionInfo" /* 20350 */;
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
      CircleXIcon = tmp(6922).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6747).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12380).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13333).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(6922).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
