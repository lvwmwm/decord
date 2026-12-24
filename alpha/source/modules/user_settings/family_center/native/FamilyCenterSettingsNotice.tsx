// Module ID: 17330
// Function ID: 17331
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 8186, 21, 8517, 17193, 2935, 10501, 8568, 6115, 1114, 2]
// Exports: default

// Module 17330 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2935 from "module_2935" /* 2935 */;
import Constants from "Constants" /* 8186 */;
import LayerActionCreators from "LayerActionCreators" /* 8568 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10501 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 17193 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8517);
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
