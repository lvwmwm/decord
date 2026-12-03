// Module ID: 16547
// Function ID: 16548
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 7910, 21, 8238, 16415, 2903, 10096, 8288, 5860, 1112, 2]
// Exports: default

// Module 16547 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2903 from "module_2903" /* 2903 */;
import Constants from "Constants" /* 7910 */;
import LayerActionCreators from "LayerActionCreators" /* 8288 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10096 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16415 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8238);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2903.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2903.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
