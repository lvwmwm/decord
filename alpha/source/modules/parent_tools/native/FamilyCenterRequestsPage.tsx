// Module ID: 16990
// Function ID: 16991
// Name: FamilyCenterRequestsPage
// Dependencies: [19, 17, 8347, 11727, 21, 5244, 575, 8345, 12611, 12610, 1113, 2881, 5762, 11771, 16942, 7625, 16945, 16943, 16991, 16996, 17004, 2]
// Exports: default

// Module 16990 (FamilyCenterRequestsPage)
import nativeDefault from "native" /* 575 */;
import _modDef2881 from "module_2881" /* 2881 */;
import Text_Text from "Text/Text" /* 5762 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7625 */;
import useUserLinks from "useUserLinks" /* 8345 */;
import Constants from "Constants" /* 11727 */;
import useHelpLineVisibility from "useHelpLineVisibility" /* 11771 */;
import useAgeSpecificText from "useAgeSpecificText" /* 12610 */;
import useIsParentExperienceDefault from "useIsParentExperience" /* 12611 */;
import useShowParentAgeLockoutDefault from "useShowParentAgeLockout" /* 16942 */;
import FamilyCenterParentalConsentNoticeDefault from "FamilyCenterParentalConsentNotice" /* 16945 */;
import FamilyCenterAcceptedLinksDefault from "FamilyCenterAcceptedLinks" /* 16996 */;
import FamilyCenterPendingLinksDefault from "FamilyCenterPendingLinks" /* 17004 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8347 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let c3;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj2;
let obj4;
let obj5;
function FamilyCenterMaxConnectionsBlurb() {
  let obj3;
  const tmp = closure_10();
  const obj = useUserLinks;
  const hasMaxConnections = obj.useHasMaxConnections();
  const tmp6 = useIsParentExperienceDefault() ? hasOwnProperty : metroRequire;
  useAgeSpecificText;
  const intl = tmp2(1113).intl;
  intl.formatToPlainString(_modDef2881["1/PzIj"], { maxConnections: tmp6 });
  const intl2 = tmp2(1113).intl;
  let tmp10 = null;
  if (hasMaxConnections) {
    const obj2 = { style: tmp.container, children: metroImportAll(Text_Text.Text, obj3) };
    obj3 = { variant: "footnote/medium", color: "text-muted", children: tmp9 };
    tmp10 = metroImportAll(_false, obj2);
  }
  return tmp10;
}
function FamilyCenterHelpLineInfo() {
  let formatResult;
  let intl3;
  let items;
  const tmp = closure_12();
  const obj = useHelpLineVisibility;
  const shouldShowHelplineLink = obj.useShouldShowHelplineLink();
  const obj2 = useHelpLineVisibility;
  const shouldShowThroughlineLink = obj2.useShouldShowThroughlineLink();
  const tmp7 = useIsParentExperienceDefault();
  if (shouldShowHelplineLink) {
    const intl2 = tmp2(1113).intl;
    formatResult = intl2.format(tmp6(2881)["KOwsf/"], { helpLink: "https://support.discord.com/hc/articles/7925648993943-Crisis-Text-Line" });
  } else {
    formatResult = null;
    if (shouldShowThroughlineLink) {
      const intl = tmp2(1113).intl;
      const obj3 = { helpLink: THROUGHLINE_URL };
      formatResult = intl.format(tmp6(2881)["6tsC8u"], obj3);
    }
  }
  let tmp10 = null;
  if (!tmp7) {
    tmp10 = null;
    if (null != formatResult) {
      const obj4 = { style: tmp.container, children: items };
      const obj5 = { style: tmp.supportHeader, variant: "heading-xs/semibold", children: intl3.string(_modDef2881["7/tVhv"]) };
      const Text = tmp2(5762).Text;
      intl3 = tmp2(1113).intl;
      items = [metroImportAll(Text, obj5), ];
      const obj6 = { variant: "body-xs/medium", color: "text-muted", children: formatResult };
      items[1] = metroImportAll(Text_Text.Text, obj6);
      tmp10 = React4(_false, obj4);
    }
  }
  return tmp10;
}
({ View: c3, ScrollView: closure_4 } = react_native);
({ MAX_PARENT_TO_TEEN_ACTIVE_CONNECTIONS: hasOwnProperty, MAX_TEEN_TO_PARENT_ACTIVE_CONNECTIONS: metroRequire } = FamilyCenterConstants);
const THROUGHLINE_URL = Constants.THROUGHLINE_URL;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2 };
obj2 = { display: "flex", paddingTop: nativeDefault.space.PX_12, marginTop: nativeDefault.space.PX_12, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, borderTopWidth: 1 };
let closure_10 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let obj3 = { container: obj4, supportHeader: obj5 };
obj4 = { display: "flex", marginTop: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj5 = { marginBottom: nativeDefault.space.PX_4 };
let closure_12 = createStyles(obj3);
createStyles = createStyles_mod;
let obj6 = { scrollView: { flex: 1 }, container: { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 } };
({ paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 });
let closure_14 = createStyles.createStyles(obj6);
const result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterRequestsPage.tsx");

export default function FamilyCenterRequestsPage() {
  let SafeAreaPaddingView;
  let items;
  let obj3;
  const tmp = closure_14();
  const obj = { style: tmp.scrollView, children: metroImportAll(SafeAreaPaddingView, obj3) };
  const obj2 = { style: tmp.container, children: items };
  const tmp4 = useShowParentAgeLockoutDefault();
  SafeAreaPaddingView = common_SafeAreaView.SafeAreaPaddingView;
  items = [metroImportAll(FamilyCenterParentalConsentNoticeDefault, {}), , , , , ];
  obj3 = { bottom: true, children: React4(_false, obj2) };
  items[1] = metroImportAll(importDefault(tmp4 ? 16943 : 16991), {});
  items[2] = metroImportAll(FamilyCenterAcceptedLinksDefault, {});
  items[3] = metroImportAll(FamilyCenterPendingLinksDefault, {});
  items[4] = metroImportAll(FamilyCenterMaxConnectionsBlurb, {});
  items[5] = metroImportAll(FamilyCenterHelpLineInfo, {});
  return metroImportAll(React3, obj);
};
