// Module ID: 16386
// Function ID: 16387
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 7898, 21, 8270, 16254, 2867, 9215, 6413, 5782, 1112, 2]
// Exports: default

// Module 16386 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2867 from "module_2867" /* 2867 */;
import LayerActionCreators from "LayerActionCreators" /* 6413 */;
import Constants from "Constants" /* 7898 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 9215 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16254 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8270);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2867.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2867.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
