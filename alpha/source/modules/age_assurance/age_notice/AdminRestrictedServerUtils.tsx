// Module ID: 11991
// Function ID: 11992
// Name: AdminRestrictedServerUtils
// Dependencies: [5169, 5231, 5973, 1071, 8107, 5964, 5996, 504, 5995, 1114, 3686, 5974, 8414, 2]
// Exports: useAdminRestrictedServerGate, useIsAgeRestrictedServerSettingVisible, useRestrictedServerSettingNotice

// Module 11991 (AdminRestrictedServerUtils)
import Constants from "Constants" /* 1071 */;
import _modDef3686 from "module_3686" /* 3686 */;
import GuildRecord from "GuildRecord" /* 5169 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5964 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5974 */;
import AgeGroup from "AgeGroup" /* 5996 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8107 */;
import useUserIsTeen from "useUserIsTeen" /* 8414 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import AgeNoticeConstants from "AgeNoticeConstants" /* 5973 */;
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
    const tmpResult = tmp(5995);
    const adminRestrictedServerGateAgeGroup = tmpResult.getAdminRestrictedServerGateAgeGroup(obj2);
    let tmp8 = null;
    if (null != adminRestrictedServerGateAgeGroup) {
      const obj3 = { title: intl.string(_modDef3686["Zu/c2d"]), description: string(F1bZkG), agreement: intl3.string(tmp(1114).t.FDSSia), disagreement: intl4.string(_modDef3686.UThTzx), modalType: tmp(5964).NsfwSpaceWarningModalType.GUILD_ADMIN_AGE_RESTRICTED, onAgree: handleConfirmAgeForRestrictedServer, onDisagree: handleOpenRestrictedServerTicket };
      intl = tmp(1114).intl;
      const intl2 = tmp(1114).intl;
      string = intl2.string;
      if (adminRestrictedServerGateAgeGroup === tmp(5996).AgeGroup.TEEN) {
        F1bZkG = tmp9(3686).JtvMPB;
      } else {
        F1bZkG = tmp9(3686).F1bZkG;
      }
      intl3 = tmp(1114).intl;
      intl4 = tmp(1114).intl;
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
        const intl2 = tmp(1114).intl;
        const obj2 = { handleOnSubmitTicketHook: handleOpenRestrictedServerTicket };
        formatResult = intl2.format(_modDef3686.OHS3mC, obj2);
      } else {
        const intl = tmp(1114).intl;
        const obj3 = { handleOnSubmitTicketHook: handleOpenRestrictedServerTicket, handleOnConfirmAgeHook: handleConfirmAgeForRestrictedServer };
        formatResult = intl.format(_modDef3686.dA3UoS, obj3);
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
