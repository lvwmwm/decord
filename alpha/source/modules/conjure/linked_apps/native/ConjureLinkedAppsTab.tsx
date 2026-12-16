// Module ID: 19324
// Function ID: 19325
// Name: ConjureLinkedAppsTab
// Dependencies: [19, 17, 5489, 21, 5310, 575, 19325, 5830, 10965, 6901, 5831, 7018, 7782, 6927, 1114, 4451, 5757, 5845, 2]
// Exports: default

// Module 19324 (ConjureLinkedAppsTab)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl11 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import AlertModal from "AlertModal" /* 5757 */;
import Stack_Stack from "Stack/Stack" /* 5830 */;
import Text_Text from "Text/Text" /* 5831 */;
import conjureLinkedAppData from "conjureLinkedAppData" /* 19325 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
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
    tmp15 = closure_5(tmp12(10965), obj6);
    tmp14 = closure_5;
  } else {
    tmp14 = closure_5;
    const obj7 = { style: tmp.iconPlaceholder, children: closure_5(AppsIcon, obj8) };
    obj8 = { size: "xxs", color: otherName(575).colors.INTERACTIVE_ICON_DEFAULT };
    AppsIcon = tmp8(6901).AppsIcon;
    tmp15 = closure_5(tmp13, obj7);
  }
  items = [tmp15, ];
  const obj9 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, style: tmp.appName, children: otherName };
  items[1] = tmp14(Text_Text.Text, obj9);
  items1 = [closure_6(View, obj5), , ];
  let tmp14Result = null;
  if (null != linkedAppPurposeResult) {
    const obj10 = { variant: "body-sm/normal", color: "text-default", lineClamp: 2, children: linkedAppPurposeResult };
    tmp14Result = tmp14(tmp8(5831).Text, obj10);
  }
  items1[1] = tmp14Result;
  const obj11 = { children: null };
  const tmp18 = closure_7;
  if (editable) {
    let testDataToggle;
    const TableRowGroup2 = tmp8(7018).TableRowGroup;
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
      tmp14Result7 = tmp14(tmp8(7782).TableSwitchRow, obj12);
    }
    const items2 = [tmp14Result7, , , ];
    let prop;
    if (linkedAppSettingsResult != null) {
      prop = linkedAppSettingsResult.legacyLiveUsesPreview;
    }
    let tmp14Result8 = null;
    if (true === prop) {
      const obj13 = {
        label: intl2.string(otherName(4451).oLIrTG),
        onPress() {
              return dependencyMap(_undefined.fixLiveBuild);
            }
      };
      const TableRow2 = tmp8(6927).TableRow;
      intl2 = tmp8(1114).intl;
      tmp14Result8 = tmp14(TableRow2, obj13);
    }
    items2[1] = tmp14Result8;
    let tmp14Result9 = null;
    if (null != onOpenTargetSettings) {
      const obj14 = { label: intl3.formatToPlainString(otherName(4451).DfBXSF, obj15), arrow: true, onPress: onOpenTargetSettings };
      const TableRow3 = tmp8(6927).TableRow;
      intl3 = tmp8(1114).intl;
      obj15 = { target: sides.target };
      tmp14Result9 = tmp14(TableRow3, obj14);
    }
    const obj16 = { hasIcons: false, children: items2 };
    items2[2] = tmp14Result9;
    const obj17 = {
      label: intl4.string(otherName(4451).bN1S9T),
      variant: "danger",
      onPress: function confirmRemove() {
          let intl;
          let intl2;
          let intl3;
          let obj2;
          let obj3;
          const tmp = AlertModal;
          const showConfirmModal = tmp.showConfirmModal;
          const obj = { key: "ConjureRemoveLinkedApp-" + require, title: intl.formatToPlainString(_modDef4451.zSfIvv, obj2), content: intl2.formatToPlainString(_modDef4451["7TX+mR"], obj3), confirmText: intl3.string(_modDef4451.vDZEGQ), variant: "destructive", onConfirm: View };
          intl = intl11.intl;
          obj2 = { name: otherName };
          intl2 = intl11.intl;
          obj3 = { name: otherName };
          intl3 = intl11.intl;
          showConfirmModal(obj);
        }
    };
    const TableRow4 = tmp8(6927).TableRow;
    intl4 = tmp8(1114).intl;
    items2[3] = tmp14(TableRow4, obj17);
    const items3 = [closure_6(TableRowGroup2, obj16), ];
    let note;
    if (linkedAppSettingsResult != null) {
      note = linkedAppSettingsResult.note;
    }
    let tmp14Result10 = null;
    if (null != note) {
      const obj18 = { variant: "body-sm/normal", color: "text-muted", children: linkedAppSettingsResult.note };
      tmp14Result10 = tmp14(tmp8(5831).Text, obj18);
    }
    items3[1] = tmp14Result10;
    obj11.children = items3;
    tmp21 = obj11;
  } else {
    let tmp14Result11 = null;
    if (null != linkedAppDataSummaryResult) {
      const obj19 = { variant: "body-sm/normal", color: "text-subtle", children: linkedAppDataSummaryResult };
      tmp14Result11 = tmp14(tmp8(5831).Text, obj19);
    }
    const items4 = [tmp14Result11, ];
    let tmp14Result12 = null;
    if (null != onOpenTargetSettings) {
      const obj20 = { hasIcons: false, children: tmp14(TableRow, obj21) };
      const TableRowGroup = tmp8(7018).TableRowGroup;
      obj21 = { label: intl.formatToPlainString(otherName(4451).DfBXSF, obj22), arrow: true, onPress: onOpenTargetSettings };
      TableRow = tmp8(6927).TableRow;
      intl = tmp8(1114).intl;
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
  let intl10;
  let intl2;
  let intl3;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items1;
  let items2;
  let items4;
  let onConnectApp;
  let str2;
  let str3;
  let string;
  let targets;
  let tmp16;
  let tmp5Result;
  linkedApps = linkedApps.linkedApps;
  ({ onOpenSettings: importDefault, onConnectApp } = linkedApps);
  dependencyMap = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  ({ callers, targets, projects: c2, names: c3, failed, setBuild: c4, remove: c5, setTargetBuild: c6, removeTarget: c7 } = linkedApps);
  let tmp = 0 === callers.length;
  const saved = linkedApps.saved;
  if (tmp) {
    tmp = 0 === targets.length;
  }
  let tmp2 = c6;
  let tmp3 = linkedApps;
  let obj = { spacing: null, children: null };
  const Stack = linkedApps(5830).Stack;
  const space = nativeDefault.space;
  if (tmp) {
    obj.spacing = space.PX_16;
    let obj2 = { variant: "body-sm/normal", color: "text-subtle", children: intl5.string(tmp5(4451).HLPZMu) };
    const Text4 = tmp3(5831).Text;
    intl5 = tmp3(1114).intl;
    const items = [c5(Text4, obj2), , ];
    const obj3 = { hasIcons: false, children: items1 };
    const TableRowGroup = tmp3(7018).TableRowGroup;
    const obj4 = { label: intl6.string(_modDef4451.fRTWn2), subLabel: intl7.string(_modDef4451.p7G7PQ) };
    const TableRow = tmp3(6927).TableRow;
    intl6 = tmp3(1114).intl;
    intl7 = tmp3(1114).intl;
    items1 = [c5(TableRow, obj4), ];
    const obj5 = { label: intl8.string(_modDef4451["5/XYee"]), subLabel: intl9.string(_modDef4451.rdQhKP) };
    const TableRow2 = tmp3(6927).TableRow;
    intl8 = tmp3(1114).intl;
    intl9 = tmp3(1114).intl;
    items1[1] = c5(TableRow2, obj5);
    items[1] = tmp2(TableRowGroup, obj3);
    let tmp17Result = null;
    const tmp17 = c5;
    if (null != onConnectApp) {
      const obj6 = { variant: "primary", size: "sm", text: intl10.string(_modDef4451["6ZzPbr"]), onPress: onConnectApp };
      const Button2 = tmp3(5845).Button;
      intl10 = tmp3(1114).intl;
      tmp17Result = tmp17(Button2, obj6);
    }
    items[2] = tmp17Result;
    obj.children = items;
    tmp16 = obj;
  } else {
    let tmp14Result;
    obj.spacing = space.PX_24;
    let tmp6 = null;
    let tmp2Result = null;
    if (callers.length > 0) {
      const obj7 = { spacing: nativeDefault.space.PX_16, children: items2 };
      const Stack2 = tmp3(5830).Stack;
      const obj8 = { variant: "body-xs/semibold", color: "text-muted", accessibilityRole: "header", children: intl.string(_modDef4451.uLPdNT) };
      const Text = tmp3(5831).Text;
      intl = tmp3(1114).intl;
      items2 = [
        c5(Text, obj8),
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
      tmp2Result = tmp2(Stack2, obj7);
    }
    const items3 = [tmp2Result, , , ];
    let tmp2Result2 = null;
    if (targets.length > 0) {
      const obj9 = { spacing: nativeDefault.space.PX_16, children: items4 };
      const Stack3 = tmp3(5830).Stack;
      const obj10 = { variant: "body-xs/semibold", color: "text-muted", accessibilityRole: "header", children: intl2.string(_modDef4451.L3Bf1s) };
      const Text2 = tmp3(5831).Text;
      intl2 = tmp3(1114).intl;
      items4 = [
        c5(Text2, obj10),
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
      tmp2Result2 = tmp2(Stack3, obj9);
    }
    items3[1] = tmp2Result2;
    let tmp11 = null;
    if (null != onConnectApp) {
      const obj11 = { variant: "secondary", size: "sm", text: intl3.string(_modDef4451.v3ACTL), onPress: onConnectApp };
      const Button = tmp3(5845).Button;
      intl3 = tmp3(1114).intl;
      tmp11 = c5(Button, obj11);
    }
    items3[2] = tmp11;
    if (failed) {
      let str = "text-muted";
      const Text3 = tmp3(5831).Text;
      const tmp14 = c5;
      if (failed) {
        str = "text-feedback-critical";
      }
      const obj12 = { variant: "body-sm/normal", color: str, accessibilityRole: str2, accessibilityLiveRegion: str3, children: string(failed ? tmp5Result.dIEOrl : tmp5Result["/d6saK"]) };
      str2 = undefined;
      if (failed) {
        str2 = "alert";
      }
      str3 = "polite";
      if (failed) {
        str3 = "assertive";
      }
      const intl4 = tmp3(1114).intl;
      string = intl4.string;
      tmp5Result = _modDef4451;
      tmp14Result = tmp14(Text3, obj12);
    } else {
      tmp14Result = null;
    }
    items3[3] = tmp14Result;
    obj.children = items3;
    tmp16 = obj;
  }
  return tmp2(Stack, tmp16);
};
