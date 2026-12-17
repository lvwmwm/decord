// Module ID: 17014
// Function ID: 17015
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 8098, 21, 8428, 16878, 2892, 10390, 8479, 6036, 1114, 2]
// Exports: default

// Module 17014 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2892 from "module_2892" /* 2892 */;
import Constants from "Constants" /* 8098 */;
import LayerActionCreators from "LayerActionCreators" /* 8479 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10390 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16878 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8428);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2892.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2892.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
