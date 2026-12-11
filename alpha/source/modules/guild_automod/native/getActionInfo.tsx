// Module ID: 20552
// Function ID: 20553
// Name: getActionInfo
// Dependencies: [12541, 6979, 6804, 12530, 13471, 20553, 2]
// Exports: getActionInfo

// Module 20552 (getActionInfo)
import Constants from "Constants" /* 12541 */;
import BaseActionInfo from "BaseActionInfo" /* 20553 */;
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
      CircleXIcon = tmp(6979).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6804).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12530).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13471).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(6979).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
