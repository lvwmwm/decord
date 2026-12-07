// Module ID: 20401
// Function ID: 20402
// Name: getActionInfo
// Dependencies: [12435, 6923, 6748, 12424, 13377, 20402, 2]
// Exports: getActionInfo

// Module 20401 (getActionInfo)
import Constants from "Constants" /* 12435 */;
import BaseActionInfo from "BaseActionInfo" /* 20402 */;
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
      CircleXIcon = tmp(6923).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6748).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12424).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13377).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(6923).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
