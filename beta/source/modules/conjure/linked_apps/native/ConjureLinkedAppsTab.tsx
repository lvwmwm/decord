// Module ID: 19205
// Function ID: 19206
// Name: ConjureLinkedAppsTab
// Dependencies: [19, 17, 5423, 21, 5244, 575, 19206, 5761, 10886, 6831, 5762, 6948, 7712, 6857, 1113, 4381, 5688, 6859, 5776, 2]
// Exports: default

// Module 19205 (ConjureLinkedAppsTab)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl13 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;
import AlertModal from "AlertModal" /* 5688 */;
import Stack_Stack from "Stack/Stack" /* 5761 */;
import Text_Text from "Text/Text" /* 5762 */;
import conjureLinkedAppData from "conjureLinkedAppData" /* 19206 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let size;
function ConnectionSection(purpose) {
  let AppsIcon;
  let TableRow;
  let _undefined;
  let build;
  let editable;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let items1;
  let obj15;
  let obj21;
  let obj22;
  let obj8;
  let onConfirm;
  let onOpenTargetSettings;
  let otherName;
  let otherProject;
  let sides;
  let tmp14;
  let tmp15;
  let tmp21;
  ({ id: require, otherName } = purpose);
  ({ otherProject, sides, build, editable, onBuildChange: dependencyMap, onRemove: View, onOpenTargetSettings } = purpose);
  let c4;
  purpose = purpose.purpose;
  let tmp = closure_8();
  let linkedAppSettingsResult = null;
  if (editable) {
    let obj = conjureLinkedAppData;
    linkedAppSettingsResult = obj.linkedAppSettings(sides, build);
  }
  c4 = linkedAppSettingsResult;
  let linkedAppDataSummaryResult = null;
  if (!editable) {
    let obj2 = conjureLinkedAppData;
    linkedAppDataSummaryResult = obj2.linkedAppDataSummary(sides, build);
  }
  let obj3 = conjureLinkedAppData;
  const linkedAppPurposeResult = obj3.linkedAppPurpose(purpose);
  const obj4 = { spacing: otherName(575).space.PX_8, children: items1 };
  const Stack = Stack_Stack.Stack;
  const obj5 = { style: tmp.app, children: items };
  if (null != otherProject) {
    const obj6 = { project: otherProject, size: "header" };
    tmp15 = closure_5(tmp12(10886), obj6);
    tmp14 = closure_5;
  } else {
    tmp14 = closure_5;
    const obj7 = { style: tmp.iconPlaceholder, children: closure_5(AppsIcon, obj8) };
    obj8 = { size: "xxs", color: otherName(575).colors.INTERACTIVE_ICON_DEFAULT };
    AppsIcon = tmp8(6831).AppsIcon;
    tmp15 = closure_5(tmp13, obj7);
  }
  items = [tmp15, ];
  const obj9 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, style: tmp.appName, children: otherName };
  items[1] = tmp14(Text_Text.Text, obj9);
  items1 = [closure_6(View, obj5), , ];
  let tmp14Result = null;
  if (null != linkedAppPurposeResult) {
    const obj10 = { variant: "body-sm/normal", color: "text-default", lineClamp: 2, children: linkedAppPurposeResult };
    tmp14Result = tmp14(tmp8(5762).Text, obj10);
  }
  items1[1] = tmp14Result;
  const obj11 = { children: null };
  const tmp18 = closure_7;
  if (editable) {
    let testDataToggle;
    const TableRowGroup2 = tmp8(6948).TableRowGroup;
    if (linkedAppSettingsResult != null) {
      testDataToggle = linkedAppSettingsResult.testDataToggle;
    }
    let tmp14Result7 = null;
    if (null != testDataToggle) {
      const obj12 = {
        label: linkedAppSettingsResult.testDataToggle.label,
        subLabel: linkedAppSettingsResult.testDataToggle.description,
        value: linkedAppSettingsResult.testDataToggle.checked,
        onValueChange(arg0) {
              const testDataToggle = _undefined.testDataToggle;
              return dependencyMap(testDataToggle.buildFor(arg0));
            }
      };
      tmp14Result7 = tmp14(tmp8(7712).TableSwitchRow, obj12);
    }
    const items2 = [tmp14Result7, , , ];
    let prop;
    if (linkedAppSettingsResult != null) {
      prop = linkedAppSettingsResult.legacyLiveUsesPreview;
    }
    let tmp14Result8 = null;
    if (true === prop) {
      const obj13 = {
        label: intl2.string(otherName(4381).oLIrTG),
        onPress() {
              return dependencyMap(_undefined.fixLiveBuild);
            }
      };
      const TableRow2 = tmp8(6857).TableRow;
      intl2 = tmp8(1113).intl;
      tmp14Result8 = tmp14(TableRow2, obj13);
    }
    items2[1] = tmp14Result8;
    let tmp14Result9 = null;
    if (null != onOpenTargetSettings) {
      const obj14 = { label: intl3.formatToPlainString(otherName(4381).DfBXSF, obj15), arrow: true, onPress: onOpenTargetSettings };
      const TableRow3 = tmp8(6857).TableRow;
      intl3 = tmp8(1113).intl;
      obj15 = { target: sides.target };
      tmp14Result9 = tmp14(TableRow3, obj14);
    }
    const obj16 = { hasIcons: false, children: items2 };
    items2[2] = tmp14Result9;
    const obj17 = {
      label: intl4.string(otherName(4381).bN1S9T),
      variant: "danger",
      onPress: function confirmRemove() {
          let intl;
          let intl2;
          let intl3;
          let obj2;
          let obj3;
          const tmp = AlertModal;
          const showConfirmModal = tmp.showConfirmModal;
          const obj = { key: "ConjureRemoveLinkedApp-" + require, title: intl.formatToPlainString(_modDef4381.zSfIvv, obj2), content: intl2.formatToPlainString(_modDef4381["7TX+mR"], obj3), confirmText: intl3.string(_modDef4381.vDZEGQ), variant: "destructive", onConfirm: View };
          intl = intl13.intl;
          obj2 = { name: otherName };
          intl2 = intl13.intl;
          obj3 = { name: otherName };
          intl3 = intl13.intl;
          showConfirmModal(obj);
        }
    };
    const TableRow4 = tmp8(6857).TableRow;
    intl4 = tmp8(1113).intl;
    items2[3] = tmp14(TableRow4, obj17);
    const items3 = [closure_6(TableRowGroup2, obj16), ];
    let note;
    if (linkedAppSettingsResult != null) {
      note = linkedAppSettingsResult.note;
    }
    let tmp14Result10 = null;
    if (null != note) {
      const obj18 = { variant: "body-sm/normal", color: "text-muted", children: linkedAppSettingsResult.note };
      tmp14Result10 = tmp14(tmp8(5762).Text, obj18);
    }
    items3[1] = tmp14Result10;
    obj11.children = items3;
    tmp21 = obj11;
  } else {
    let tmp14Result11 = null;
    if (null != linkedAppDataSummaryResult) {
      const obj19 = { variant: "body-sm/normal", color: "text-subtle", children: linkedAppDataSummaryResult };
      tmp14Result11 = tmp14(tmp8(5762).Text, obj19);
    }
    const items4 = [tmp14Result11, ];
    let tmp14Result12 = null;
    if (null != onOpenTargetSettings) {
      const obj20 = { hasIcons: false, children: tmp14(TableRow, obj21) };
      const TableRowGroup = tmp8(6948).TableRowGroup;
      obj21 = { label: intl.formatToPlainString(otherName(4381).DfBXSF, obj22), arrow: true, onPress: onOpenTargetSettings };
      TableRow = tmp8(6857).TableRow;
      intl = tmp8(1113).intl;
      obj22 = { target: sides.target };
      tmp14Result12 = tmp14(TableRowGroup, obj20);
    }
    items4[1] = tmp14Result12;
    obj11.children = items4;
    tmp21 = obj11;
  }
  items1[2] = closure_6(tmp18, tmp21);
  return closure_6(Stack, obj4);
}
const View = react_native.View;
const canPublishProject = ConjureProjectStore.canPublishProject;
({ jsx: hasOwnProperty, jsxs: metroRequire, Fragment: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { app: obj2, appName: { flexShrink: 1 }, iconPlaceholder: size };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
size = { alignItems: "center", justifyContent: "center", width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20, borderRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
let closure_8 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/linked_apps/native/ConjureLinkedAppsTab.tsx");

export default function ConjureLinkedAppsTab(linkedApps) {
  let _undefined;
  let _undefined2;
  let _undefined3;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  let callers;
  let failed;
  let intl;
  let intl11;
  let intl12;
  let intl2;
  let intl3;
  let intl5;
  let intl6;
  let items;
  let items1;
  let items10;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let onConnectApp;
  let str2;
  let str3;
  let string;
  let targets;
  let tmp12Result;
  let tmp4Result;
  linkedApps = linkedApps.linkedApps;
  ({ onOpenSettings: importDefault, onConnectApp } = linkedApps);
  dependencyMap = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  ({ callers, targets, projects: c2, names: c3, failed, setBuild: c4, remove: c5, setTargetBuild: c6, removeTarget: c7 } = linkedApps);
  const saved = linkedApps.saved;
  if (0 === callers.length) {
    let tmpResult3;
    if (0 === targets.length) {
      const Card = linkedApps(6859).Card;
      let obj2 = { spacing: nativeDefault.space.PX_12, children: items1 };
      const Stack4 = linkedApps(5761).Stack;
      const obj3 = { spacing: nativeDefault.space.PX_4, children: items };
      const Stack5 = linkedApps(5761).Stack;
      const obj4 = { variant: "heading-md/semibold", color: "text-strong", children: intl5.string(_modDef4381.Os0o04) };
      const Heading = linkedApps(5762).Heading;
      intl5 = linkedApps(1113).intl;
      items = [c5(Heading, obj4), ];
      const obj5 = { variant: "body-sm/normal", color: "text-subtle", children: intl6.string(_modDef4381.HLPZMu) };
      const Text4 = linkedApps(5762).Text;
      intl6 = linkedApps(1113).intl;
      items[1] = c5(Text4, obj5);
      items1 = [c6(Stack5, obj3), , ];
      const obj6 = { spacing: nativeDefault.space.PX_6, children: items4 };
      const Stack6 = linkedApps(5761).Stack;
      const obj7 = { variant: "body-sm/normal", color: "text-subtle", children: items3 };
      const Text5 = linkedApps(5762).Text;
      const obj8 = { variant: "body-sm/semibold", color: "text-default", children: items2 };
      const Text6 = linkedApps(5762).Text;
      const intl7 = linkedApps(1113).intl;
      items2 = [intl7.string(_modDef4381.fRTWn2), ":"];
      items3 = ["\u2022", " ", c6(Text6, obj8), " "];
      const intl8 = linkedApps(1113).intl;
      items3[4] = intl8.string(_modDef4381.p7G7PQ);
      items4 = [c6(Text5, obj7), ];
      const obj9 = { variant: "body-sm/normal", color: "text-subtle", children: items6 };
      const Text7 = linkedApps(5762).Text;
      const obj10 = { variant: "body-sm/semibold", color: "text-default", children: items5 };
      const Text8 = linkedApps(5762).Text;
      const intl9 = linkedApps(1113).intl;
      items5 = [intl9.string(_modDef4381["5/XYee"]), ":"];
      items6 = ["\u2022", " ", c6(Text8, obj10), " "];
      const intl10 = linkedApps(1113).intl;
      items6[4] = intl10.string(_modDef4381.rdQhKP);
      items4[1] = c6(Text7, obj9);
      items1[1] = c6(Stack6, obj6);
      let tmp18Result = null;
      if (null != onConnectApp) {
        const obj11 = { spacing: nativeDefault.space.PX_6, children: items7 };
        const Stack7 = tmp16(5761).Stack;
        const obj12 = { variant: "primary", size: "sm", text: intl11.string(_modDef4381["6ZzPbr"]), onPress: onConnectApp };
        const Button2 = tmp16(5776).Button;
        intl11 = tmp16(1113).intl;
        items7 = [c5(Button2, obj12), ];
        const obj13 = { variant: "body-xs/normal", color: "text-muted", children: intl12.string(_modDef4381.hTSow9) };
        const Text9 = tmp16(5762).Text;
        intl12 = tmp16(1113).intl;
        items7[1] = c5(Text9, obj13);
        tmp18Result = tmp18(Stack7, obj11);
      }
      items1[2] = tmp18Result;
      const obj14 = { children: c6(Stack4, obj2) };
      tmpResult3 = tmp15(Card, obj14);
    }
    return tmpResult3;
  }
  let tmp = c6;
  let tmp2 = linkedApps;
  let tmp3 = dependencyMap;
  let obj = { spacing: nativeDefault.space.PX_24, children: items9 };
  const Stack = linkedApps(5761).Stack;
  let tmpResult = null;
  if (callers.length > 0) {
    const obj15 = { spacing: nativeDefault.space.PX_16, children: items8 };
    const Stack2 = tmp2(5761).Stack;
    let tmp6 = c5;
    const obj16 = { variant: "body-xs/semibold", color: "text-muted", accessibilityRole: "header", children: intl.string(_modDef4381.uLPdNT) };
    const Text = tmp2(5762).Text;
    intl = tmp2(1113).intl;
    items8 = [
      c5(Text, obj16),
      callers.map((project_id) => {
          let obj2;
          let tmp3;
          const obj = {
            id: "caller-" + project_id.project_id,
            otherName: _undefined2[project_id.project_id],
            otherProject: tmp3,
            sides: obj2.linkedAppCallerSides(project_id, project_id),
            build: null,
            purpose: null,
            editable: true,
            onBuildChange(arg0) {
              return c4(project_id.project_id, arg0);
            },
            onRemove() {
              return c5(project_id.project_id);
            }
          };
          tmp3 = _undefined[project_id.project_id];
          const tmp = c5;
          const tmp2 = ConnectionSection;
          if (tmp3 == null) {
            tmp3 = null;
          }
          ({ build: obj.build, purpose: obj.purpose } = project_id);
          obj2 = linkedApps(_undefined[6]);
          return tmp(tmp2, obj, project_id.project_id);
        })
    ];
    tmpResult = tmp(Stack2, obj15);
  }
  items9 = [tmpResult, , , ];
  let tmpResult2 = null;
  if (targets.length > 0) {
    const obj17 = { spacing: nativeDefault.space.PX_16, children: items10 };
    const Stack3 = tmp2(5761).Stack;
    const obj18 = { variant: "body-xs/semibold", color: "text-muted", accessibilityRole: "header", children: intl2.string(_modDef4381.L3Bf1s) };
    const Text2 = tmp2(5762).Text;
    intl2 = tmp2(1113).intl;
    items10 = [
      c5(Text2, obj18),
      targets.map((project_id) => {
          let fn;
          let obj2;
          let tmp = _undefined[project_id.project_id];
          if (tmp == null) {
            tmp = null;
          }
          let tmp2 = null != tmp;
          if (tmp2) {
            tmp2 = _undefined3(tmp);
          }
          if (tmp2) {
            tmp2 = null != c6;
          }
          if (tmp2) {
            tmp2 = null != c7;
          }
          const obj = {
            id: "target-" + project_id.project_id,
            otherName: _undefined2[project_id.project_id],
            otherProject: tmp,
            sides: obj2.linkedAppTargetSides(project_id, project_id),
            build: null,
            purpose: null,
            editable: tmp2,
            onBuildChange(arg0) {
              let tmpResult;
              if (c6 != null) {
                tmpResult = tmp(project_id.project_id, arg0);
              }
              return tmpResult;
            },
            onRemove() {
              let tmpResult;
              if (c7 != null) {
                tmpResult = tmp(project_id.project_id);
              }
              return tmpResult;
            },
            onOpenTargetSettings: fn
          };
          ({ build: obj.build, purpose: obj.purpose } = project_id);
          fn = undefined;
          obj2 = linkedApps(_undefined[6]);
          const tmp6 = c5;
          const tmp7 = ConnectionSection;
          if (null != tmp) {
            if (_undefined3(tmp)) {
              fn = () => importDefault(project_id.project_id);
            }
          }
          return tmp6(tmp7, obj, project_id.project_id);
        })
    ];
    tmpResult2 = tmp(Stack3, obj17);
  }
  items9[1] = tmpResult2;
  let tmp9 = null;
  if (null != onConnectApp) {
    const obj19 = { variant: "secondary", size: "sm", text: intl3.string(_modDef4381.v3ACTL), onPress: onConnectApp };
    const Button = tmp2(5776).Button;
    intl3 = tmp2(1113).intl;
    tmp9 = c5(Button, obj19);
  }
  items9[2] = tmp9;
  if (failed) {
    let str = "text-muted";
    const Text3 = tmp2(5762).Text;
    const tmp12 = c5;
    if (failed) {
      str = "text-feedback-critical";
    }
    const obj20 = { variant: "body-sm/normal", color: str, accessibilityRole: str2, accessibilityLiveRegion: str3, children: string(failed ? tmp4Result.dIEOrl : tmp4Result["/d6saK"]) };
    str2 = undefined;
    if (failed) {
      str2 = "alert";
    }
    str3 = "polite";
    if (failed) {
      str3 = "assertive";
    }
    const intl4 = tmp2(1113).intl;
    string = intl4.string;
    tmp4Result = _modDef4381;
    tmp12Result = tmp12(Text3, obj20);
  } else {
    tmp12Result = null;
  }
  items9[3] = tmp12Result;
  tmpResult3 = tmp(Stack, obj);
};
