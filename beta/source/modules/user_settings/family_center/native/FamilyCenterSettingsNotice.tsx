// Module ID: 17316
// Function ID: 17317
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 8182, 21, 8513, 17179, 2933, 10496, 8564, 6113, 1114, 2]
// Exports: default

// Module 17316 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2933 from "module_2933" /* 2933 */;
import Constants from "Constants" /* 8182 */;
import LayerActionCreators from "LayerActionCreators" /* 8564 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10496 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 17179 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8513);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2933.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2933.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
