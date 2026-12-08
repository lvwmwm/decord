// Module ID: 18481
// Function ID: 18482
// Name: WaterwheelsDiscoverHeader
// Dependencies: [19, 17, 8931, 21, 575, 5189, 5622, 18482, 5359, 504, 14892, 8045, 1113, 2684, 7864, 5907, 5711, 2]
// Exports: default

// Module 18481 (WaterwheelsDiscoverHeader)
import nativeDefault from "native" /* 575 */;
import HapticUtils from "HapticUtils" /* 5622 */;
import FastImageDefault from "FastImage" /* 5907 */;
import GameControllerIcon2 from "GameControllerIcon" /* 7864 */;
import useGameRecordsDefault from "useGameRecords" /* 14892 */;
import openWaterwheelsInterestPickerDefault from "openWaterwheelsInterestPicker" /* 18482 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8931 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5189 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, icon, importDefault;

let c3;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let tmp5;
const _modDef2684 = tmp5(2684);
function openPicker() {
  const obj = HapticUtils;
  const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_LIGHT);
  openWaterwheelsInterestPickerDefault(true);
}
({ Pressable: c3, StyleSheet: closure_4, View: hasOwnProperty } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const PX_32 = nativeDefault.space.PX_32;
const PX_12 = nativeDefault.space.PX_12;
let closure_11 = createStyles.createStyles((arg0) => {
  let obj2;
  let obj5;
  let obj6;
  let obj7;
  let obj8;
  let rect;
  let size1;
  let size2;
  let BACKGROUND_BASE_LOWER = arg0;
  const obj = { header: obj2, title: { flexShrink: 1 }, picks: { minWidth: nativeDefault.space.PX_48, minHeight: nativeDefault.space.PX_48, flexDirection: "row", alignItems: "center", justifyContent: "flex-end" }, icon: size, ring: rect, overflowChip: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED }, overflowBacking: obj5, overflowBase: obj6, overflowFill: obj7, overlap: obj8, image: size1, placeholder: size2 };
  obj2 = { height: nativeDefault.space.PX_64, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_4, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, zIndex: 1 };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_LOW);
  ({ minWidth: nativeDefault.space.PX_48, minHeight: nativeDefault.space.PX_48, flexDirection: "row", alignItems: "center", justifyContent: "flex-end" });
  size = { width: PX_32, height: PX_32, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, alignItems: "center", justifyContent: "center" };
  rect = { position: "absolute", top: -3, bottom: -3, left: -3, right: -3, borderWidth: 3, borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, borderRadius: nativeDefault.radii.sm + 3 };
  obj5 = { borderRadius: nativeDefault.radii.sm, backgroundColor: BACKGROUND_BASE_LOWER };
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED });
  const merged1 = Object.assign(absoluteFillObject.absoluteFillObject);
  if (arg0 == null) {
    BACKGROUND_BASE_LOWER = tmp(575).colors.BACKGROUND_BASE_LOWER;
  }
  obj6 = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
  const merged2 = Object.assign(tmp5.absoluteFillObject);
  obj7 = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
  const merged3 = Object.assign(tmp5.absoluteFillObject);
  obj8 = { marginLeft: -PX_12 };
  size1 = { width: tmp4, height: tmp4, borderRadius: tmp(575).radii.sm };
  size2 = { width: tmp4, height: tmp4, borderRadius: tmp(575).radii.sm, backgroundColor: tmp(575).colors.BACKGROUND_MOD_SUBTLE };
  return obj;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverHeader.tsx");

export default function WaterwheelsDiscoverHeader(status) {
  let closure_1;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let obj16;
  let obj6;
  let obj8;
  let picks;
  let tmp14Result;
  let tmp9;
  _require = undefined;
  importDefault = undefined;
  let tmp2 = _require;
  status = status.status;
  let obj = require("client_themes/ClientThemesUtils");
  let tmp4 = closure_11(obj.useGradientValue());
  _require = tmp4;
  let obj2 = require("get initialized");
  let items = [InterestPickerSessionStore];
  const stateFromStoresArray = obj2.useStateFromStoresArray(items, () => picks.getPicks());
  const tmp5 = importDefault;
  importDefault = useGameRecordsDefault(stateFromStoresArray);
  let num = 4;
  const slice = stateFromStoresArray.slice;
  if (stateFromStoresArray.length > 4) {
    num = 3;
  }
  const substr = slice(0, num);
  const diff = stateFromStoresArray.length - substr.length;
  if ("loading" === status) {
    let obj3 = { style: tmp4.placeholder, accessible: false };
    tmp14Result = closure_7(closure_5, obj3);
    tmp9 = closure_7;
  } else if (0 === stateFromStoresArray.length) {
    let obj4 = { variant: "secondary", size: "sm", accessibilityLabel: intl2.string(_modDef2684.SCFT8N), icon: closure_7(tmp2(7864).GameControllerIcon, { size: "sm" }), onPress: openPicker };
    const IconButton = tmp2(8045).IconButton;
    intl2 = tmp2(1113).intl;
    tmp14Result = closure_7(IconButton, obj4);
    tmp9 = closure_7;
  } else {
    let tmp14 = closure_7;
    let obj5 = { style: tmp4.picks, accessibilityRole: "button", accessibilityLabel: intl4.string(_modDef2684["788GGP"]), accessibilityValue: obj6, onPress: openPicker, children: closure_8(closure_5, obj8) };
    intl4 = tmp2(1113).intl;
    obj6 = { text: items1.join(", ") };
    const intl5 = tmp2(1113).intl;
    const obj7 = { count: stateFromStoresArray.length };
    items1 = [intl5.formatToPlainString(_modDef2684.tQPcpe, obj7)];
    HermesBuiltin.arraySpread(items1, substr.flatMap((item) => {
      let closure_0 = item;
      const found = closure_1.find((id) => id.id === closure_0);
      let name;
      if (found != null) {
        name = found.name;
      }
      if (name == null) {
        name = [];
      }
      return name;
    }), 1);
    let str = ", ";
    obj8 = { style: tmp4.picks, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", pointerEvents: "none", children: items2 };
    items2 = [
      substr.map((item, index) => {
          let items1;
          let obj4;
          let str;
          let tmp14Result;
          icon = item;
          const found = closure_1.find((id) => id.id === closure_0);
          let iconURL;
          if (found != null) {
            iconURL = found.getIconURL(128);
          }
          let tmp2 = iconURL;
          if (iconURL == null) {
            let coverURL;
            if (found != null) {
              coverURL = found.getCoverURL(128);
            }
            tmp2 = coverURL;
          }
          const items = [icon.icon, ];
          let overlap = index > 0;
          const tmp4 = metroImportAll;
          if (overlap) {
            overlap = tmp6.overlap;
          }
          const obj = { style: items, children: items1 };
          items[1] = overlap;
          let tmp7 = null;
          if (index > 0) {
            const obj2 = { style: icon.ring };
            tmp7 = metroImportDefault(tmp5, obj2);
          }
          items1 = [tmp7, ];
          if (null != tmp2) {
            const obj3 = { source: obj4, resizeMode: str, style: icon.image, accessible: false };
            str = "cover";
            obj4 = { uri: tmp2 };
            const tmp14 = metroImportDefault;
            const tmp17 = FastImageDefault;
            if (null != iconURL) {
              str = "contain";
            }
            tmp14Result = tmp14(tmp17, obj3);
          } else {
            const obj5 = { size: "sm", color: nativeDefault.colors.ICON_SUBTLE };
            const GameControllerIcon = GameControllerIcon2.GameControllerIcon;
            tmp14Result = metroImportDefault(GameControllerIcon, obj5);
          }
          items1[1] = tmp14Result;
          return tmp4(hasOwnProperty, obj, item);
        }),

    ];
    let tmp19Result = diff > 0;
    const tmp15 = closure_3;
    if (tmp19Result) {
      const obj9 = { style: items3, children: items4 };
      items3 = [, ];
      ({ icon: arr4[0], overlap: arr4[1] } = tmp4);
      const obj10 = { style: tmp4.ring };
      items4 = [tmp14(closure_5, obj10), ];
      const obj11 = { style: items5, children: items6 };
      items5 = [, ];
      ({ icon: arr6[0], overflowChip: arr6[1] } = tmp4);
      const obj12 = { style: tmp4.overflowBacking };
      items6 = [tmp14(closure_5, obj12), , , ];
      const obj13 = { style: tmp4.overflowBase };
      items6[1] = tmp14(closure_5, obj13);
      const obj14 = { style: tmp4.overflowFill };
      items6[2] = tmp14(closure_5, obj14);
      const obj15 = { variant: "body-sm/semibold", color: "text-default", lineClamp: 1, children: intl.formatToPlainString(_modDef2684["OxfP+s"], obj16) };
      const Text = tmp2(5711).Text;
      intl = tmp2(1113).intl;
      obj16 = { count: diff };
      items6[3] = tmp14(Text, obj15);
      items4[1] = closure_8(closure_5, obj11);
      tmp19Result = tmp19(tmp20, obj9);
    }
    items2[1] = tmp19Result;
    tmp14Result = tmp14(tmp15, obj5);
    tmp9 = tmp14;
  }
  const obj17 = { style: tmp4.header, children: items7 };
  const obj18 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", style: tmp4.title, lineClamp: 1, maxFontSizeMultiplier: 2, children: intl3.string(_modDef2684.v010oN) };
  const Heading = tmp2(5711).Heading;
  intl3 = tmp2(1113).intl;
  items7 = [tmp9(Heading, obj18), tmp14Result];
  return closure_8(closure_5, obj17);
};
