// Module ID: 20414
// Function ID: 20415
// Name: getActionInfo
// Dependencies: [12445, 6926, 6751, 12434, 13387, 20415, 2]
// Exports: getActionInfo

// Module 20414 (getActionInfo)
import Constants from "Constants" /* 12445 */;
import BaseActionInfo from "BaseActionInfo" /* 20415 */;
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
      CircleXIcon = tmp(6926).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6751).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12434).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13387).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(6926).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
