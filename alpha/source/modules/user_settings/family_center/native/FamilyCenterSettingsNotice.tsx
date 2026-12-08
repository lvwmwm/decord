// Module ID: 16751
// Function ID: 16752
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 7950, 21, 8283, 16618, 2876, 10236, 8333, 5901, 1113, 2]
// Exports: default

// Module 16751 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2876 from "module_2876" /* 2876 */;
import Constants from "Constants" /* 7950 */;
import LayerActionCreators from "LayerActionCreators" /* 8333 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10236 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16618 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8283);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2876.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2876.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
