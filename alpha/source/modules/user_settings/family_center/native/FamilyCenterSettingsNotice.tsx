// Module ID: 16614
// Function ID: 16615
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 7975, 21, 8303, 16482, 2904, 10161, 8353, 5924, 1113, 2]
// Exports: default

// Module 16614 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2904 from "module_2904" /* 2904 */;
import Constants from "Constants" /* 7975 */;
import LayerActionCreators from "LayerActionCreators" /* 8353 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10161 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16482 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8303);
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
