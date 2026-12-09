// Module ID: 16739
// Function ID: 16740
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 7948, 21, 8278, 16606, 2876, 10228, 8328, 5900, 1113, 2]
// Exports: default

// Module 16739 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2876 from "module_2876" /* 2876 */;
import Constants from "Constants" /* 7948 */;
import LayerActionCreators from "LayerActionCreators" /* 8328 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10228 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16606 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8278);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2876.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2876.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
