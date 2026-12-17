// Module ID: 20780
// Function ID: 20781
// Name: getActionInfo
// Dependencies: [12757, 7065, 6890, 12746, 13642, 20781, 2]
// Exports: getActionInfo

// Module 20780 (getActionInfo)
import Constants from "Constants" /* 12757 */;
import BaseActionInfo from "BaseActionInfo" /* 20781 */;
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
      CircleXIcon = tmp(7065).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6890).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12746).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13642).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(7065).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
