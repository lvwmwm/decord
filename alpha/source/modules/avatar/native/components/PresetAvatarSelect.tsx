// Module ID: 20269
// Function ID: 20270
// Name: PresetAvatarSelect
// Dependencies: [19, 17, 21, 20270, 20271, 20272, 20273, 20274, 20275, 20276, 20277, 1149, 1113, 5189, 575, 5711, 6812, 5907, 2]
// Exports: default, getDefaultAvatar

// Module 20269 (PresetAvatarSelect)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import react_nativeDefault from "react-native" /* 1149 */;
import Text_Text from "Text/Text" /* 5711 */;
import FastImageDefault from "FastImage" /* 5907 */;
import Pressables from "Pressables" /* 6812 */;
import AssetRegistryDefault from "AssetRegistry" /* 20270 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 20271 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 20272 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 20273 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 20274 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 20275 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 20276 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 20277 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5189 */;
import size_mod from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
let size;
function label() {
  const intl = intl2.intl;
  return intl.string(intl2.t.Jb8PYM);
}
const label2 = function label() {
  const intl = intl2.intl;
  return intl.string(intl2.t["3h0yoI"]);
};
const label3 = function label() {
  const intl = intl2.intl;
  return intl.string(intl2.t.frIpZ5);
};
const label4 = function label() {
  const intl = intl2.intl;
  return intl.string(intl2.t.zpfUeg);
};
function DefaultAvatarButton(selected) {
  let accessibilityLabel;
  let intl;
  let obj2;
  let onSelect;
  let source;
  selected = selected.selected;
  ({ source, onSelect, accessibilityLabel } = selected);
  const tmp = closure_10();
  items = [tmp.defaultAvatarContainer, ];
  let prop;
  const PressableOpacity = Pressables.PressableOpacity;
  if (selected) {
    prop = tmp.defaultAvatarSelected;
  }
  items[1] = prop;
  const obj = { style: items, accessibilityRole: "button", accessibilityLabel, accessibilityState: { selected }, accessibilityHint: intl.string(intl2.t.vw2RsD), onPress: onSelect, children: hasOwnProperty(FastImageDefault, obj2) };
  intl = tmp3(1113).intl;
  obj2 = { style: tmp.defaultAvatarButton, source };
  return hasOwnProperty(PressableOpacity, obj);
}
({ Image: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let items = [AssetRegistryDefault, AssetRegistryDefault2, AssetRegistryDefault3, AssetRegistryDefault4, AssetRegistryDefault5, AssetRegistryDefault6, AssetRegistryDefault7, AssetRegistryDefault8];
let closure_8 = {};
let obj = {
  avatar: AssetRegistryDefault,
  label() {
    const intl = intl2.intl;
    return intl.string(intl2.t["u/VENK"]);
  }
};
let items1 = [obj, , , , , , , ];
let obj2 = {
  avatar: AssetRegistryDefault2,
  label() {
    const intl = intl2.intl;
    return intl.string(intl2.t["pBx+d8"]);
  }
};
items1[1] = obj2;
let obj3 = {
  avatar: AssetRegistryDefault3,
  label() {
    const intl = intl2.intl;
    return intl.string(intl2.t.vbERmz);
  }
};
items1[2] = obj3;
let obj4 = {
  avatar: AssetRegistryDefault4,
  label() {
    const intl = intl2.intl;
    return intl.string(intl2.t.Ecxz3Z);
  }
};
items1[3] = obj4;
items1[4] = { avatar: AssetRegistryDefault5, label };
({ avatar: AssetRegistryDefault5, label });
items1[5] = { avatar: AssetRegistryDefault6, label: label2 };
({ avatar: AssetRegistryDefault6, label: label2 });
items1[6] = { avatar: AssetRegistryDefault7, label: label3 };
({ avatar: AssetRegistryDefault7, label: label3 });
items1[7] = { avatar: AssetRegistryDefault8, label: label4 };
({ avatar: AssetRegistryDefault8, label: label4 });
let createStyles = createStyles_mod;
const obj9 = { container: { display: "flex", alignItems: "center", flex: 1 }, buttonsContainer: { display: "flex", flexDirection: "row", marginTop: 20, justifyContent: "space-between" }, defaultAvatarButton: size, defaultAvatarContainer: { marginHorizontal: 8, width: 56, height: 56, padding: 2, borderWidth: 2, borderRadius: 28, borderColor: "transparent", display: "flex", alignItems: "center", justifyContent: "center" }, defaultAvatarSelected: { borderColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE } };
size = { height: 48, width: 48, borderRadius: nativeDefault.radii.xl };
createStyles = createStyles.createStyles;
({ borderColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE });
let closure_10 = createStyles(obj9);
size = size_mod;
const result = size.fileFinishedImporting("modules/avatar/native/components/PresetAvatarSelect.tsx");

export default function PresetAvatarSelect(arg0) {
  let intl;
  let items2;
  ({ onAvatarSelect: require, selectedAvatar: importDefault } = arg0);
  const tmp = closure_10();
  let obj = { style: tmp.container, accessibilityRole: "list", children: items };
  let obj2 = { variant: "body-sm/medium", color: "text-default", children: intl.string(intl2.t.yP28YL) };
  const Text = Text_Text.Text;
  intl = intl2.intl;
  items = [closure_5(Text, obj2), , ];
  const obj3 = {
    style: tmp.buttonsContainer,
    children: items1.map((item) => {
      let formatToPlainString;
      let obj2;
      let v1K8jaQ;
      require = item;
      const label = tmp.label;
      const obj = {
        source: items1[item].avatar,
        onSelect() {
          return require(item);
        },
        selected: closure_1 === item,
        accessibilityLabel: formatToPlainString(v1K8jaQ, obj2)
      };
      const intl = intl2.intl;
      formatToPlainString = intl.formatToPlainString;
      obj2 = { index: item + 1, description: label() };
      v1K8jaQ = intl2.t["1K8jaQ"];
      return closure_1_5(DefaultAvatarButton, obj, item);
    })
  };
  items1 = [0, 1, 2, 3];
  items[1] = closure_5(closure_4, obj3);
  const obj4 = {
    style: tmp.buttonsContainer,
    children: items2.map((item) => {
      let formatToPlainString;
      let obj2;
      let v1K8jaQ;
      require = item;
      const label = tmp.label;
      const obj = {
        source: items1[item].avatar,
        onSelect() {
          return require(item);
        },
        selected: closure_1 === item,
        accessibilityLabel: formatToPlainString(v1K8jaQ, obj2)
      };
      const intl = intl2.intl;
      formatToPlainString = intl.formatToPlainString;
      obj2 = { index: item + 1, description: label() };
      v1K8jaQ = intl2.t["1K8jaQ"];
      return closure_1_5(DefaultAvatarButton, obj, item);
    })
  };
  items2 = [4, 5, 6, 7];
  items[2] = closure_5(closure_4, obj4);
  return closure_6(closure_4, obj);
};
export const DEFAULT_AVATARS = items;
export function getDefaultAvatar(arg0) {
  if (null != arg0) {
    if (null == closure_8[arg0]) {
      const obj = react_nativeDefault;
      const assetSync = obj.readAssetSync(_false.resolveAssetSource(items[arg0]).uri, "base64");
      if (null != assetSync) {
        const _HermesInternal = HermesInternal;
        closure_8[arg0] = "data:image/png;base64," + assetSync;
      }
    }
    return { source: items[arg0], dataUri: closure_8[arg0] };
  }
}
export const DEFAULT_AVATARS_WITH_LABELS = items1;
