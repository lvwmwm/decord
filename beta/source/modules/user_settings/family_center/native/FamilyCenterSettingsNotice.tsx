// Module ID: 16329
// Function ID: 16330
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 7841, 21, 8213, 16197, 2848, 9158, 6356, 5725, 1112, 2]
// Exports: default

// Module 16329 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2848 from "module_2848" /* 2848 */;
import LayerActionCreators from "LayerActionCreators" /* 6356 */;
import Constants from "Constants" /* 7841 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 9158 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16197 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8213);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2848.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2848.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
