// Module ID: 16832
// Function ID: 16833
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 8000, 21, 8335, 16696, 2879, 10285, 8385, 5949, 1113, 2]
// Exports: default

// Module 16832 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2879 from "module_2879" /* 2879 */;
import Constants from "Constants" /* 8000 */;
import LayerActionCreators from "LayerActionCreators" /* 8385 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10285 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16696 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8335);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2879.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2879.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
