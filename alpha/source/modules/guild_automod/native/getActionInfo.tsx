// Module ID: 20983
// Function ID: 20984
// Name: getActionInfo
// Dependencies: [13122, 7146, 6971, 13111, 13997, 20984, 2]
// Exports: getActionInfo

// Module 20983 (getActionInfo)
import Constants from "Constants" /* 13122 */;
import BaseActionInfo from "BaseActionInfo" /* 20984 */;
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
      CircleXIcon = tmp(13111).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13997).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(7146).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
