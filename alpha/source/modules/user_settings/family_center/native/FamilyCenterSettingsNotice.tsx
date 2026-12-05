// Module ID: 16616
// Function ID: 16617
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 7976, 21, 8304, 16484, 2904, 10162, 8354, 5924, 1113, 2]
// Exports: default

// Module 16616 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2904 from "module_2904" /* 2904 */;
import Constants from "Constants" /* 7976 */;
import LayerActionCreators from "LayerActionCreators" /* 8354 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10162 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16484 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8304);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2904.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2904.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
