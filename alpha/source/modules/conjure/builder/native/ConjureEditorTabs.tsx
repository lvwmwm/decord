// Module ID: 19599
// Function ID: 19600
// Name: ConjureEditorTabs
// Dependencies: [19, 17, 21, 5398, 575, 19516, 1114, 4499, 19600, 15161, 5925, 2]
// Exports: default

// Module 19599 (ConjureEditorTabs)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 19516 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
({ ScrollView: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { scroll: { flexGrow: 0 }, strip: obj2, tab: obj3 };
obj2 = { flexGrow: 1, justifyContent: "center", paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_4, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorTabs.tsx");

export default function ConjureEditorTabs(arg0) {
  let activeTarget;
  let intl;
  let tab;
  let targets;
  ({ targets, activeTarget, projectName: require, onSelect: importDefault } = arg0);
  let c3;
  const tmp = closure_7();
  dependencyMap = tmp;
  let previewTargetKeyResult = null;
  if (null != activeTarget) {
    let obj = conjurePreviewTargets;
    previewTargetKeyResult = obj.previewTargetKey(activeTarget);
  }
  c3 = previewTargetKeyResult;
  let obj2 = {
    horizontal: true,
    showsHorizontalScrollIndicator: false,
    alwaysBounceHorizontal: false,
    style: tmp.scroll,
    contentContainerStyle: tmp.strip,
    accessibilityRole: "tablist",
    accessibilityLabel: intl.string(_modDef4499.I2ucou),
    children: targets.map((item) => {
      let items;
      let obj5;
      let tmpResult;
      require = item;
      const obj = require("conjurePreviewTargets");
      const previewTargetKeyResult = obj.previewTargetKey(item);
      const obj2 = require("conjurePreviewTabIcon");
      const obj3 = {
        style: tab.tab,
        accessibilityRole: "tab",
        accessibilityState: { selected: previewTargetKeyResult === c3 },
        onPress() {
          return importDefault(item);
        },
        children: items
      };
      const previewTabIconResult = obj2.previewTabIcon(item);
      const tmp7 = require("AnimatedPressableOpacity");
      const colors = require("native").colors;
      const obj4 = { importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: closure_1_5(previewTabIconResult, obj5) };
      obj5 = { size: "xs", color: previewTargetKeyResult === c3 ? colors.TEXT_DEFAULT : colors.TEXT_MUTED };
      items = [closure_1_5(closure_1_4, obj4), ];
      let str = "text-muted";
      const Text = tmp(tmp2[10]).Text;
      const tmp6 = closure_1_6;
      if (previewTargetKeyResult === c3) {
        str = "text-default";
      }
      const obj6 = { variant: "body-sm/medium", color: str, lineClamp: 1, children: tmpResult.getPreviewTabLabel(item, require) };
      tmpResult = require("conjurePreviewTargets");
      items[1] = closure_1_5(Text, obj6);
      return tmp6(tmp7, obj3, previewTargetKeyResult);
    })
  };
  intl = intl2.intl;
  return closure_5(c3, obj2);
};
