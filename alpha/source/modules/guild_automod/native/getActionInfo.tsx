// Module ID: 20957
// Function ID: 20958
// Name: getActionInfo
// Dependencies: [13104, 7146, 6971, 13093, 13979, 20958, 2]
// Exports: getActionInfo

// Module 20957 (getActionInfo)
import Constants from "Constants" /* 13104 */;
import BaseActionInfo from "BaseActionInfo" /* 20958 */;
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
      CircleXIcon = tmp(7146).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6971).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(13093).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13979).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(7146).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
