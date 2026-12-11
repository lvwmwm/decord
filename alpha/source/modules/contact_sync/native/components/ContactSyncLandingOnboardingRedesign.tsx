// Module ID: 13710
// Function ID: 13711
// Name: ContactSyncLandingOnboardingRedesign
// Dependencies: [5, 19, 17, 6581, 21, 5242, 575, 6942, 6588, 5958, 13711, 5762, 1113, 5776, 13712, 13703, 2]
// Exports: default

// Module 13710 (ContactSyncLandingOnboardingRedesign)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import FastImageDefault from "FastImage" /* 5958 */;
import NativePermissionConstants from "NativePermissionConstants" /* 6581 */;
import NavigatorConstants from "NavigatorConstants" /* 6942 */;
import RedesignContactSyncDiscoverabilityFooterDefault from "RedesignContactSyncDiscoverabilityFooter" /* 13703 */;
import AssetRegistryDefault from "AssetRegistry" /* 13711 */;
import ContactSyncErrorDefault from "ContactSyncError" /* 13712 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

let c1, c2;

let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
let size1;
let tmp4;
const View = react_native.View;
const NativePermissionTypes = NativePermissionConstants.NativePermissionTypes;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { content: obj2, headerImage: size, title: obj3, subtitle: obj4, buttonContainer: size1, trailing: obj5 };
obj2 = { flex: 1, justifyContent: "center", alignItems: "center", textAlign: "center", marginTop: tmp4 - NavigatorConstants.NAV_BAR_HEIGHT };
createStyles = createStyles.createStyles;
tmp4 = -nativeDefault.space.PX_32;
size = { height: 135, width: 216, marginBottom: nativeDefault.space.PX_24 };
obj3 = { marginBottom: nativeDefault.space.PX_8 };
obj4 = { marginBottom: nativeDefault.space.PX_24 };
size1 = { height: 48, width: "100%", paddingHorizontal: nativeDefault.space.PX_16 };
obj5 = { paddingBottom: nativeDefault.space.PX_4, justifyContent: "flex-end", paddingHorizontal: nativeDefault.space.PX_16 };
let closure_10 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/contact_sync/native/components/ContactSyncLandingOnboardingRedesign.tsx");

export default function ContactSyncLandingOnboardingRedesign(onNext) {
  let Button;
  let discoverabilityEnabled;
  let error;
  let intl;
  let intl2;
  let intl3;
  let items1;
  let items2;
  let loading;
  let obj7;
  let setDiscoverabilityEnabled;
  onNext = onNext.onNext;
  ({ loading, error, discoverabilityEnabled, setDiscoverabilityEnabled } = onNext);
  const tmp = closure_10();
  const items = [onNext];
  let obj = { children: items2 };
  let obj2 = { style: tmp.content, children: items1 };
  const callback = react.useCallback(_asyncToGenerator(async (arg0, value) => {
    let v1;
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c2 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_0 = tmp3;
            const obj2 = c1(c2[8]);
            c1 = 1;
            c2 = 1;
            const obj5 = { value: obj2.requestPermission(constants.CONTACTS), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          if (value) {
            closure_128_0();
          }
          c2 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp10) {
        c2 = 3;
        throw tmp10;
      }
    }
  }), items);
  let obj3 = { resizeMode: "contain", style: tmp.headerImage, source: AssetRegistryDefault };
  const tmp3 = FastImageDefault;
  items1 = [closure_7(tmp3, obj3), , , , ];
  let obj4 = { style: tmp.title, variant: "heading-xl/semibold", accessibilityRole: "header", children: intl.string(onNext(1113).t["/G+nci"]) };
  const Text = onNext(5762).Text;
  intl = onNext(1113).intl;
  items1[1] = closure_7(Text, obj4);
  let obj5 = { style: tmp.subtitle, variant: "body-sm/medium", children: intl2.string(onNext(1113).t.G8zcHt) };
  const Text2 = onNext(5762).Text;
  intl2 = onNext(1113).intl;
  items1[2] = closure_7(Text2, obj5);
  const obj6 = { style: tmp.buttonContainer, children: closure_7(Button, obj7) };
  obj7 = { variant: "primary", size: "lg", text: intl3.string(onNext(1113).t.LhlgY9), onPress: callback, loading };
  Button = onNext(5776).Button;
  intl3 = onNext(1113).intl;
  items1[3] = closure_7(View, obj6);
  items1[4] = closure_7(ContactSyncErrorDefault, { error });
  items2 = [closure_8(View, obj2), ];
  const obj8 = { style: tmp.trailing, children: closure_7(RedesignContactSyncDiscoverabilityFooterDefault, { discoverabilityEnabled, onValueChanged: setDiscoverabilityEnabled }) };
  items2[1] = closure_7(View, obj8);
  return closure_8(closure_9, obj);
};
