// Module ID: 17387
// Function ID: 17388
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 8187, 21, 8518, 17250, 2935, 10502, 8569, 6116, 1114, 2]
// Exports: default

// Module 17387 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2935 from "module_2935" /* 2935 */;
import Constants from "Constants" /* 8187 */;
import LayerActionCreators from "LayerActionCreators" /* 8569 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10502 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 17250 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8518);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2935.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2935.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
