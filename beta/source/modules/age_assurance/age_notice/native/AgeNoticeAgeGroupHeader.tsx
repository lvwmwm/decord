// Module ID: 16647
// Function ID: 16648
// Name: AgeNoticeAgeGroupHeader
// Dependencies: [32, 19, 17, 5855, 5034, 21, 5188, 575, 5021, 5879, 3596, 7977, 16637, 9646, 5923, 5710, 1113, 6811, 6886, 16636, 16648, 5724, 2]
// Exports: AgeNoticeAgeGroupHeader

// Module 16647 (AgeNoticeAgeGroupHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1113 */;
import _modDef3596 from "module_3596" /* 3596 */;
import dismissible_content from "dismissible_content" /* 5021 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5034 */;
import Text_Text from "Text/Text" /* 5710 */;
import AgeNoticeConstants from "AgeNoticeConstants" /* 5855 */;
import AgeGroup from "AgeGroup" /* 5879 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7977 */;
import useAgeGroupPresentation from "useAgeGroupPresentation" /* 16636 */;
import handleOpenUnconfirmedAgeGroupSupportArticle from "handleOpenUnconfirmedAgeGroupSupportArticle" /* 16648 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5188 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c9;
let metroImportAll;
let obj2;
let obj3;
let obj4;
function handleOpenBlog() {
  const obj = AgeVerificationActionCreatorsDefault;
  obj.openUrl(AGE_NOTICE_BLOG_URL);
}
function AccountStatusNotice(ageGroup) {
  let closure_0;
  let first;
  let intl;
  let intl2;
  _require = undefined;
  ageGroup = ageGroup.ageGroup;
  const tmp = closure_10();
  const obj = require("AgeNoticeLazy");
  const shouldShowAgeNotice = obj.useShouldShowAgeNotice();
  const obj2 = require("useSelectedDismissibleContent");
  [first, [][0]] = obj2.useSelectedDismissibleContent(shouldShowAgeNotice ? items : closure_12);
  _require = tmp7;
  let tmp9 = null;
  if (shouldShowAgeNotice) {
    tmp9 = null;
    if (null != first) {
      const obj3 = { style: tmp.notice, children: items };
      const obj4 = { style: tmp.noticeIcon, children: closure_8(require("CircleInformationIcon").CircleInformationIcon, { size: "xs", color: "text-link" }) };
      items = [closure_8(View, obj4), , ];
      obj5 = { style: tmp.noticeBody, variant: "body-sm/normal", color: "text-default", children: intl.format(obj5[ageGroup], obj6) };
      const Text = tmp2(5710).Text;
      intl = tmp2(1113).intl;
      obj6 = { handleOnBlogHook: handleOpenBlog };
      items[1] = closure_8(Text, obj5);
      const obj7 = { style: tmp.noticeDismiss, activeOpacity: 0.5, accessibilityRole: "button", accessibilityLabel: intl2.string(require("intl").t.WAI6xu), hitSlop: 12, onPress: tmp8, children: closure_8(require("XSmallIcon").XSmallIcon, { size: "sm", color: "icon-strong" }) };
      const PressableOpacity = tmp2(6811).PressableOpacity;
      intl2 = tmp2(1113).intl;
      items[2] = closure_8(PressableOpacity, obj7);
      tmp9 = closure_9(View, obj3);
    }
  }
  return tmp9;
}
function AgeGroupDescription(ageGroup) {
  let format;
  let format2;
  let format3;
  let gi4ulu;
  let obj3;
  let prop;
  let v221iML;
  ageGroup = ageGroup.ageGroup;
  if (AgeGroup.AgeGroup.ADULT === ageGroup) {
    const obj2 = { variant: "body-sm/normal", color: "text-default", children: format3(gi4ulu, obj3) };
    const Text3 = tmp(5710).Text;
    const intl3 = tmp(1113).intl;
    format3 = intl3.format;
    obj3 = { handleOnAgeGatedContentHook: useAgeGroupPresentation.handleOpenAgeGatedContentArticle };
    gi4ulu = _modDef3596.gi4ulu;
    return metroImportAll(Text3, obj2);
  } else if (AgeGroup.AgeGroup.TEEN === ageGroup) {
    const obj4 = { variant: "body-sm/normal", color: "text-default", children: format2(v221iML, obj5) };
    const Text2 = tmp(5710).Text;
    const intl2 = tmp(1113).intl;
    format2 = intl2.format;
    obj5 = { handleOnAgeGatedContentHook: useAgeGroupPresentation.handleOpenAgeGatedContentArticle, handleOnConfirmAgeHook: useAgeGroupPresentation.handleShowAgeVerification };
    v221iML = _modDef3596["221iML"];
    return metroImportAll(Text2, obj4);
  } else if (AgeGroup.AgeGroup.UNVERIFIED === ageGroup) {
    const obj = { variant: "body-sm/normal", color: "text-default", children: format(prop, obj6) };
    const Text = tmp(5710).Text;
    const intl = tmp(1113).intl;
    format = intl.format;
    obj6 = { handleOnAgeGatedContentHook: handleOpenUnconfirmedAgeGroupSupportArticle.handleOpenUnconfirmedAgeGroupSupportArticle, handleOnConfirmAgeHook: useAgeGroupPresentation.handleShowAgeVerification };
    prop = _modDef3596["W0/7DD"];
    return metroImportAll(Text, obj);
  }
}
function AgeGroupCallToAction(ageGroup) {
  let intl;
  let intl2;
  ageGroup = ageGroup.ageGroup;
  if (AgeGroup.AgeGroup.ADULT === ageGroup) {
    return null;
  } else if (AgeGroup.AgeGroup.TEEN === ageGroup) {
    const obj2 = { grow: true, variant: "secondary", size: "md", text: intl2.string(_modDef3596["+7NlgO"]), onPress: useAgeGroupPresentation.handleOpenAgeGatedContentArticle };
    const Button2 = tmp(5724).Button;
    intl2 = tmp(1113).intl;
    return metroImportAll(Button2, obj2);
  } else if (AgeGroup.AgeGroup.UNVERIFIED === ageGroup) {
    const obj = { grow: true, variant: "secondary", size: "md", text: intl.string(_modDef3596["cI+bc/"]), onPress: useAgeGroupPresentation.handleShowAgeVerification };
    const Button = tmp(5724).Button;
    intl = tmp(1113).intl;
    return metroImportAll(Button, obj);
  }
}
const View = react_native.View;
const AGE_NOTICE_BLOG_URL = AgeNoticeConstants.AGE_NOTICE_BLOG_URL;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { header: obj2, notice: obj3, noticeIcon: { flexShrink: 0 }, noticeBody: { flex: 1 }, noticeDismiss: { flexShrink: 0 }, description: obj4 };
obj2 = { gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.md, borderWidth: 1, borderColor: nativeDefault.colors.TEXT_LINK, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO };
obj4 = { gap: nativeDefault.space.PX_8 };
let closure_10 = createStyles(obj);
let items = [dismissible_content.DismissibleContent.TINY_BRONCO_NOTICE];
let closure_12 = [];
let obj5 = {};
obj5[AgeGroup.AgeGroup.ADULT] = _modDef3596["8TWztV"];
obj5[AgeGroup.AgeGroup.TEEN] = _modDef3596.qSkhZH;
obj5[AgeGroup.AgeGroup.UNVERIFIED] = _modDef3596.vGxRDB;
let obj6 = {};
obj6[AgeGroup.AgeGroup.ADULT] = _modDef3596.t5QjmQ;
obj6[AgeGroup.AgeGroup.TEEN] = _modDef3596["41MDhK"];
obj6[AgeGroup.AgeGroup.UNVERIFIED] = _modDef3596.m95jW8;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeAgeGroupHeader.tsx");

export function AgeNoticeAgeGroupHeader() {
  let intl;
  let items1;
  const tmp = closure_10();
  const obj = AgeGroup;
  const ageGroup = obj.useAgeGroup();
  const obj2 = { style: tmp.header, children: items };
  items = [metroImportAll(AccountStatusNotice, { ageGroup }), , ];
  const obj3 = { style: tmp.description, children: items1 };
  const obj4 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", children: intl.string(obj6[ageGroup]) };
  const Heading = Text_Text.Heading;
  intl = intl4.intl;
  items1 = [metroImportAll(Heading, obj4), metroImportAll(AgeGroupDescription, { ageGroup })];
  items[1] = React4(View, obj3);
  items[2] = metroImportAll(AgeGroupCallToAction, { ageGroup });
  return React4(View, obj2);
}
