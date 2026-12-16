// Module ID: 17039
// Function ID: 17040
// Name: FamilyCenterActivityPage
// Dependencies: [19, 17, 21, 5310, 575, 8418, 17040, 7695, 17041, 17043, 17045, 17046, 17058, 12744, 17062, 2]
// Exports: default

// Module 17039 (FamilyCenterActivityPage)
import nativeDefault from "native" /* 575 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7695 */;
import useUserLinks from "useUserLinks" /* 8418 */;
import FamilyCenterDataConfirmationDefault from "FamilyCenterDataConfirmation" /* 12744 */;
import useShowParentAgeLockoutDefault from "useShowParentAgeLockout" /* 17040 */;
import FamilyCenterParentVerificationNoticeDefault from "FamilyCenterParentVerificationNotice" /* 17045 */;
import FamilyCenterActivityBannerDefault from "FamilyCenterActivityBanner" /* 17046 */;
import FamilyCenterFeatureRowDefault from "FamilyCenterFeatureRow" /* 17058 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
({ View: c3, ScrollView: closure_4 } = react_native);
({ jsx: hasOwnProperty, Fragment: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { scrollView: { flex: 1 }, dataConfirmation: obj2, container: obj3 };
obj2 = { marginTop: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterActivityPage.tsx");

export default function FamilyCenterActivityPage() {
  let SafeAreaPaddingView;
  let items;
  let items1;
  let obj6;
  let tmp5Result;
  const tmp = closure_8();
  const obj = useUserLinks;
  const activeLinkUserIds = obj.useActiveLinkUserIds();
  const tmp4 = useShowParentAgeLockoutDefault();
  const obj2 = { style: tmp.scrollView, children: hasOwnProperty(SafeAreaPaddingView, obj6) };
  const obj3 = { style: tmp.container, children: items };
  SafeAreaPaddingView = common_SafeAreaView.SafeAreaPaddingView;
  const tmp6 = React3;
  if (tmp4) {
    tmp5Result = tmp5(tmp3(17041), { showDisconnect: true });
  } else {
    tmp5Result = tmp5(tmp3(17043), {});
  }
  items = [tmp5Result, ];
  let tmp10 = null;
  if (!tmp4) {
    let tmp5Result1;
    if (0 === activeLinkUserIds.length) {
      const obj4 = { children: items1 };
      items1 = [hasOwnProperty(FamilyCenterParentVerificationNoticeDefault, {}), hasOwnProperty(FamilyCenterActivityBannerDefault, {}), hasOwnProperty(FamilyCenterFeatureRowDefault, {}), ];
      const obj5 = { style: tmp.dataConfirmation, children: hasOwnProperty(FamilyCenterDataConfirmationDefault, {}) };
      items1[3] = hasOwnProperty(_false, obj5);
      tmp5Result1 = tmp7(metroRequire, obj4);
    } else {
      tmp5Result1 = tmp5(tmp3(17062), {});
    }
    tmp10 = tmp5Result1;
  }
  items[1] = tmp10;
  obj6 = { bottom: true, children: metroImportDefault(_false, obj3) };
  return hasOwnProperty(tmp6, obj2);
};
