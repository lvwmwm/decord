// Module ID: 16880
// Function ID: 16881
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 8010, 21, 8345, 16744, 2881, 10301, 8395, 5952, 1113, 2]
// Exports: default

// Module 16880 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2881 from "module_2881" /* 2881 */;
import Constants from "Constants" /* 8010 */;
import LayerActionCreators from "LayerActionCreators" /* 8395 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10301 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16744 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8345);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2881.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2881.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
