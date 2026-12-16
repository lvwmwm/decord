// Module ID: 16975
// Function ID: 16976
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 8082, 21, 8418, 16839, 2889, 10378, 8469, 6021, 1114, 2]
// Exports: default

// Module 16975 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2889 from "module_2889" /* 2889 */;
import Constants from "Constants" /* 8082 */;
import LayerActionCreators from "LayerActionCreators" /* 8469 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10378 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16839 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8418);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2889.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2889.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
