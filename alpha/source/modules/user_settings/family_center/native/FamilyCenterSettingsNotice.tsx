// Module ID: 16789
// Function ID: 16790
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 7964, 21, 8299, 16653, 2877, 10250, 8349, 5915, 1113, 2]
// Exports: default

// Module 16789 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2877 from "module_2877" /* 2877 */;
import Constants from "Constants" /* 7964 */;
import LayerActionCreators from "LayerActionCreators" /* 8349 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10250 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16653 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8299);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2877.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2877.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
