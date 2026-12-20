// Module ID: 20619
// Function ID: 20620
// Name: getActionInfo
// Dependencies: [12559, 6980, 6805, 12548, 13494, 20620, 2]
// Exports: getActionInfo

// Module 20619 (getActionInfo)
import Constants from "Constants" /* 12559 */;
import BaseActionInfo from "BaseActionInfo" /* 20620 */;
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
      CircleXIcon = tmp(12548).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13494).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(6980).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
