// Module ID: 16738
// Function ID: 16739
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 7946, 21, 8276, 16605, 2874, 10226, 8326, 5898, 1113, 2]
// Exports: default

// Module 16738 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2874 from "module_2874" /* 2874 */;
import Constants from "Constants" /* 7946 */;
import LayerActionCreators from "LayerActionCreators" /* 8326 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10226 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16605 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8276);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2874.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2874.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
