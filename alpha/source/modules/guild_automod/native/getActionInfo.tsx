// Module ID: 20599
// Function ID: 20600
// Name: getActionInfo
// Dependencies: [12556, 6980, 6805, 12545, 13487, 20600, 2]
// Exports: getActionInfo

// Module 20599 (getActionInfo)
import Constants from "Constants" /* 12556 */;
import BaseActionInfo from "BaseActionInfo" /* 20600 */;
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
      CircleXIcon = tmp(6980).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6805).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12545).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13487).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(6980).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
