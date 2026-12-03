// Module ID: 18278
// Function ID: 18279
// Name: WaterwheelsDiscoverHeader
// Dependencies: [19, 17, 8887, 21, 575, 5154, 5583, 18279, 504, 14702, 18249, 5686, 1112, 2711, 7824, 5866, 5672, 2]
// Exports: default

// Module 18278 (WaterwheelsDiscoverHeader)
import nativeDefault from "native" /* 575 */;
import HapticUtils from "HapticUtils" /* 5583 */;
import FastImageDefault from "FastImage" /* 5866 */;
import GameControllerIcon2 from "GameControllerIcon" /* 7824 */;
import useGameRecordsDefault from "useGameRecords" /* 14702 */;
import useWaterwheelsDiscoverFeedDefault from "useWaterwheelsDiscoverFeed" /* 18249 */;
import openWaterwheelsInterestPickerDefault from "openWaterwheelsInterestPicker" /* 18279 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8887 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, icon, importDefault;

let c3;
let closure_4;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let size;
let size1;
let tmp5;
const _modDef2711 = tmp5(2711);
function openPicker() {
  const obj = HapticUtils;
  const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_LIGHT);
  openWaterwheelsInterestPickerDefault(true);
}
({ Pressable: c3, View: closure_4 } = react_native);
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const PX_32 = nativeDefault.space.PX_32;
const PX_12 = nativeDefault.space.PX_12;
let createStyles = createStyles_mod;
let obj = { header: obj2, title: { flexShrink: 1 }, picks: obj3, icon: size, overlap: { marginLeft: -PX_12 }, image: { width: PX_32, height: PX_32 }, placeholder: size1 };
obj2 = { height: nativeDefault.space.PX_64, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_4, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { minWidth: nativeDefault.space.PX_48, minHeight: nativeDefault.space.PX_48, flexDirection: "row", alignItems: "center", justifyContent: "flex-end" };
size = { width: PX_32, height: PX_32, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, alignItems: "center", justifyContent: "center", overflow: "hidden" };
size1 = { width: PX_32, height: PX_32, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_8 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverHeader.tsx");

export default function WaterwheelsDiscoverHeader() {
  let Text;
  let closure_1;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items1;
  let items2;
  let items3;
  let items4;
  let obj10;
  let obj5;
  let obj7;
  let obj9;
  let picks;
  let tmp14Result2;
  let tmp19;
  let tmp9;
  let tmp2 = closure_8();
  _require = tmp2;
  const tmp4 = dependencyMap;
  let obj = require("get initialized");
  let items = [InterestPickerSessionStore];
  const stateFromStoresArray = obj.useStateFromStoresArray(items, () => picks.getPicks());
  let tmp5 = importDefault;
  importDefault = useGameRecordsDefault(stateFromStoresArray);
  let num = 4;
  const status = useWaterwheelsDiscoverFeedDefault(true).status;
  const slice = stateFromStoresArray.slice;
  if (stateFromStoresArray.length > 4) {
    num = 3;
  }
  const substr = slice(0, num);
  const diff = stateFromStoresArray.length - substr.length;
  if ("loading" === status) {
    let tmp13 = closure_4;
    let obj2 = { style: tmp2.placeholder, accessible: false };
    tmp14Result2 = closure_6(closure_4, obj2);
    tmp9 = closure_6;
  } else if (0 === stateFromStoresArray.length) {
    let obj3 = { variant: "secondary", size: "sm", text: intl2.string(_modDef2711.SCFT8N), icon: closure_6(require("GameControllerIcon").GameControllerIcon, { size: "sm" }), onPress: openPicker };
    const Button = tmp3(5686).Button;
    intl2 = tmp3(1112).intl;
    tmp14Result2 = closure_6(Button, obj3);
    tmp9 = closure_6;
  } else {
    let obj4 = { style: tmp2.picks, accessibilityRole: "button", accessibilityLabel: intl4.string(_modDef2711["788GGP"]), accessibilityValue: obj5, onPress: openPicker, children: tmp19(closure_4, obj7) };
    intl4 = tmp3(1112).intl;
    obj5 = { text: items1.join(", ") };
    const intl5 = tmp3(1112).intl;
    const obj6 = { count: stateFromStoresArray.length };
    items1 = [intl5.formatToPlainString(_modDef2711.tQPcpe, obj6)];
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
    obj7 = { style: tmp2.picks, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", pointerEvents: "none", children: items2 };
    items2 = [
      substr.map((item, index) => {
          let obj3;
          let str;
          let tmp4Result;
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
          const tmp5 = React3;
          if (overlap) {
            overlap = tmp6.overlap;
          }
          const obj = { style: items, children: tmp4Result };
          items[1] = overlap;
          if (null != tmp2) {
            const obj2 = { source: obj3, resizeMode: str, style: icon.image, accessible: false };
            str = "cover";
            obj3 = { uri: tmp2 };
            const tmp13 = FastImageDefault;
            if (null != iconURL) {
              str = "contain";
            }
            tmp4Result = tmp4(tmp13, obj2);
          } else {
            const obj4 = { size: "sm", color: nativeDefault.colors.ICON_SUBTLE };
            const GameControllerIcon = GameControllerIcon2.GameControllerIcon;
            tmp4Result = tmp4(GameControllerIcon, obj4);
          }
          return metroRequire(tmp5, obj, item);
        }),

    ];
    let tmp14Result = diff > 0;
    const tmp15 = closure_3;
    tmp19 = closure_7;
    if (tmp14Result) {
      const obj8 = { style: items3, children: closure_6(Text, obj9) };
      items3 = [, ];
      ({ icon: arr4[0], overlap: arr4[1] } = tmp2);
      obj9 = { variant: "body-sm/semibold", color: "text-default", lineClamp: 1, children: intl.formatToPlainString(_modDef2711["OxfP+s"], obj10) };
      Text = tmp3(5672).Text;
      intl = tmp3(1112).intl;
      obj10 = { count: diff };
      tmp14Result = tmp14(tmp20, obj8);
    }
    items2[1] = tmp14Result;
    tmp14Result2 = tmp14(tmp15, obj4);
    tmp9 = tmp14;
  }
  const obj11 = { style: tmp2.header, children: items4 };
  const obj12 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", style: tmp2.title, lineClamp: 1, children: intl3.string(_modDef2711.v010oN) };
  const Heading = tmp3(5672).Heading;
  intl3 = tmp3(1112).intl;
  items4 = [tmp9(Heading, obj12), tmp14Result2];
  return closure_7(closure_4, obj11);
};
