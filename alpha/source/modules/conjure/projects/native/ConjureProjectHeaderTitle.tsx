// Module ID: 19661
// Function ID: 19662
// Name: ConjureProjectHeaderTitle
// Dependencies: [19, 17, 5262, 21, 5398, 575, 5554, 504, 5926, 1114, 4499, 15318, 11323, 11282, 6874, 2]
// Exports: default

// Module 19661 (ConjureProjectHeaderTitle)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import GuildIconDefault from "GuildIcon" /* 6874 */;
import ConjureProjectIconDefault from "ConjureProjectIcon" /* 11323 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15318 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5262 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { row: obj2, titles: { flex: 1, minWidth: 0, justifyContent: "center" }, titleText: { flexShrink: 1 }, subtitleRow: obj3, guildIcon: obj4, subtitleText: { flexShrink: 1 } };
obj2 = { flex: 1, marginEnd: nativeDefault.space.PX_8, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, minWidth: 0 };
obj4 = { borderRadius: nativeDefault.radii.xs };
let closure_7 = createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectHeaderTitle.tsx");

export default function ConjureProjectHeaderTitle(onPress) {
  let c0;
  let intl4;
  let items3;
  let items4;
  let items5;
  let project;
  let title;
  ({ project, title } = onPress);
  _require = undefined;
  onPress = onPress.onPress;
  const tmp = closure_7();
  let result = null;
  if (null != project) {
    const obj = require("conjureServerProject");
    result = obj.conjureServerProjectGuildId(project);
  }
  _require = result;
  const items = [GuildStore];
  const items1 = [result];
  const obj2 = require("get initialized");
  const stateFromStores = obj2.useStateFromStores(items, () => {
    let guild;
    if (null != c0) {
      guild = GuildStore.getGuild(tmp);
    }
    return guild;
  }, items1);
  if (null == project) {
    const obj3 = { accessibilityRole: "header", lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-md/medium", color: "text-default", style: tmp.titleText, children: title };
    return closure_5(require("Text/Text").Text, obj3);
  } else {
    let stringResult;
    let tmp18Result;
    if (null != result) {
      let name;
      if (stateFromStores != null) {
        name = stateFromStores.name;
      }
      if (name == null) {
        const intl2 = tmp5(1114).intl;
        name = intl2.string(_modDef4499["6bhivN"]);
      }
      stringResult = name;
    } else {
      const intl = tmp5(1114).intl;
      stringResult = intl.string(_modDef4499.KxFFKT);
    }
    const intl3 = tmp5(1114).intl;
    const stringResult1 = intl3.string(_modDef4499.wU9cFe);
    const items2 = [title, stringResult, stringResult1];
    const _Boolean = Boolean;
    const found = items2.filter(Boolean);
    const joined = found.join(", ");
    const obj4 = { style: tmp.row, onPress, accessibilityRole: "button", accessibilityLabel: joined, accessibilityHint: intl4.string(require("intl").t.hd0b7t), children: items3 };
    const tmp17 = AnimatedPressableOpacityDefault;
    intl4 = tmp5(1114).intl;
    const obj5 = { project, size: "list" };
    items3 = [closure_5(ConjureProjectIconDefault, obj5), ];
    const obj6 = { style: tmp.titles, children: items4 };
    const obj7 = { lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-sm/semibold", color: "text-default", children: title };
    items4 = [closure_5(require("Text/Text").Text, obj7), ];
    const obj8 = { style: tmp.subtitleRow, children: items5 };
    if (null == result) {
      const obj9 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED, accessible: false };
      const UserIcon = tmp5(11282).UserIcon;
      tmp18Result = tmp18(UserIcon, obj9);
    } else {
      tmp18Result = null;
      if (null != stateFromStores) {
        const obj10 = { guild: stateFromStores, size: require("GuildIcon").GuildIconSizes.XXSMALL, selected: false, style: tmp.guildIcon };
        const tmp12Result = GuildIconDefault;
        tmp18Result = tmp18(tmp12Result, obj10);
      }
    }
    items5 = [tmp18Result, ];
    const _HermesInternal = HermesInternal;
    const obj11 = { lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-xs/medium", color: "text-muted", style: tmp.subtitleText, children: "" + stringResult + " \u00B7 " + stringResult1 };
    const Text = tmp5(5926).Text;
    items5[1] = closure_5(Text, obj11);
    items4[1] = closure_6(View, obj8);
    items3[1] = closure_6(View, obj6);
    return closure_6(tmp17, obj4);
  }
};
