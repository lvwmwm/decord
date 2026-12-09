// Module ID: 11615
// Function ID: 11616
// Name: AdminRestrictedServerUtils
// Dependencies: [5071, 5136, 5870, 1071, 7993, 5861, 5894, 504, 5893, 1113, 3599, 5871, 8298, 2]
// Exports: useAdminRestrictedServerGate, useIsAgeRestrictedServerSettingVisible, useRestrictedServerSettingNotice

// Module 11615 (AdminRestrictedServerUtils)
import Constants from "Constants" /* 1071 */;
import _modDef3599 from "module_3599" /* 3599 */;
import GuildRecord from "GuildRecord" /* 5071 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5861 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5871 */;
import AgeGroup from "AgeGroup" /* 5894 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7993 */;
import useUserIsTeen from "useUserIsTeen" /* 8298 */;
import PermissionStore from "PermissionStore" /* 5136 */;
import AgeNoticeConstants from "AgeNoticeConstants" /* 5870 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let hasOwnProperty;
let metroRequire;
function handleOpenRestrictedServerTicket() {
  const obj = AgeVerificationActionCreatorsDefault;
  obj.openUrl(metroRequire);
}
function handleConfirmAgeForRestrictedServer() {
  const obj = AgeVerificationActionCreatorsDefault;
  const obj2 = { entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.NSFW_GUILD };
  const result = obj.showAgeVerificationGetStartedModal(obj2);
}
let closure_3 = GuildRecord.isGuildAgeRestrictedByDiscord;
({ AGE_NOTICE_RESTRICTED_SERVER_SETTING_LOCATION: hasOwnProperty, AGE_NOTICE_RESTRICTED_SERVER_TICKET_URL: metroRequire } = AgeNoticeConstants);
const Permissions = Constants.Permissions;
let result = size.fileFinishedImporting("modules/age_assurance/age_notice/AdminRestrictedServerUtils.tsx");

export { handleOpenRestrictedServerTicket };
export { handleConfirmAgeForRestrictedServer };
export function useAdminRestrictedServerGate(stateFromStores, arg1) {
  let F1bZkG;
  let intl;
  let intl3;
  let intl4;
  let string;
  _require = stateFromStores;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  const tmp = _require;
  const obj = require("AgeGroup");
  const ageGroup = obj.useAgeGroup();
  require("get initialized");
  [][0] = PermissionStore;
  if (flag) {
    const obj2 = { guild: stateFromStores, ageGroup, isAdmin: tmp5 };
    const tmpResult = tmp(5893);
    const adminRestrictedServerGateAgeGroup = tmpResult.getAdminRestrictedServerGateAgeGroup(obj2);
    let tmp8 = null;
    if (null != adminRestrictedServerGateAgeGroup) {
      const obj3 = { title: intl.string(_modDef3599["Zu/c2d"]), description: string(F1bZkG), agreement: intl3.string(tmp(1113).t.FDSSia), disagreement: intl4.string(_modDef3599.UThTzx), modalType: tmp(5861).NsfwSpaceWarningModalType.GUILD_ADMIN_AGE_RESTRICTED, onAgree: handleConfirmAgeForRestrictedServer, onDisagree: handleOpenRestrictedServerTicket };
      intl = tmp(1113).intl;
      const intl2 = tmp(1113).intl;
      string = intl2.string;
      if (adminRestrictedServerGateAgeGroup === tmp(5894).AgeGroup.TEEN) {
        F1bZkG = tmp9(3599).JtvMPB;
      } else {
        F1bZkG = tmp9(3599).F1bZkG;
      }
      intl3 = tmp(1113).intl;
      intl4 = tmp(1113).intl;
      tmp8 = obj3;
    }
    return tmp8;
  } else {
    return null;
  }
}
export function useRestrictedServerSettingNotice(stateFromStores) {
  const obj = AgeGroup;
  const ageGroup = obj.useAgeGroup();
  let tmp4 = null;
  if (closure_3(stateFromStores)) {
    tmp4 = null;
    const tmpResult = AgeNoticeExperiment;
    if (tmpResult.isAgeNoticeEnabled(hasOwnProperty)) {
      let formatResult;
      if (ageGroup === AgeGroup.AgeGroup.ADULT) {
        const intl2 = tmp(1113).intl;
        const obj2 = { handleOnSubmitTicketHook: handleOpenRestrictedServerTicket };
        formatResult = intl2.format(_modDef3599.OHS3mC, obj2);
      } else {
        const intl = tmp(1113).intl;
        const obj3 = { handleOnSubmitTicketHook: handleOpenRestrictedServerTicket, handleOnConfirmAgeHook: handleConfirmAgeForRestrictedServer };
        formatResult = intl.format(_modDef3599.dA3UoS, obj3);
      }
      tmp4 = formatResult;
    }
  }
  return tmp4;
}
export function useIsAgeRestrictedServerSettingVisible(stateFromStores) {
  const obj = useUserIsTeen;
  const userIsTeen = obj.useUserIsTeen();
  let tmp4 = !userIsTeen;
  if (userIsTeen) {
    let isAgeNoticeEnabledResult = closure_3(stateFromStores);
    if (isAgeNoticeEnabledResult) {
      const tmpResult = AgeNoticeExperiment;
      isAgeNoticeEnabledResult = tmpResult.isAgeNoticeEnabled(hasOwnProperty);
    }
    tmp4 = isAgeNoticeEnabledResult;
  }
  return tmp4;
}
