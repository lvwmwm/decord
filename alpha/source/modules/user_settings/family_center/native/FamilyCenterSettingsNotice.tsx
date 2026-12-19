// Module ID: 17193
// Function ID: 17194
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 8084, 21, 8415, 17056, 2870, 10381, 8466, 6017, 1114, 2]
// Exports: default

// Module 17193 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2870 from "module_2870" /* 2870 */;
import Constants from "Constants" /* 8084 */;
import LayerActionCreators from "LayerActionCreators" /* 8466 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10381 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 17056 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8415);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2870.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2870.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
