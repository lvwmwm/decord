// Module ID: 19236
// Function ID: 19237
// Name: ConjurePinnedAppSheet
// Dependencies: [19, 17, 21, 5398, 575, 5835, 11052, 15333, 7877, 1114, 4499, 11325, 5926, 7114, 7023, 7035, 6997, 11044, 6962, 11284, 11032, 13814, 15334, 11172, 10949, 11074, 15218, 2]
// Exports: default

// Module 19236 (ConjurePinnedAppSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import pinConjureApp from "pinConjureApp" /* 11044 */;
import ConjureSettingsSheet from "ConjureSettingsSheet" /* 11074 */;
import ConjureProjectIconDefault from "ConjureProjectIcon" /* 11325 */;
import useConjureProjectInteractiveTargetsDefault from "useConjureProjectInteractiveTargets" /* 15333 */;
import ConjureSurfaceOrderSheet from "ConjureSurfaceOrderSheet" /* 15334 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const ConjurePinnedAppSheet_str = "ConjurePinnedAppSheet";
let obj = { header: obj2, title: { flex: 1 } };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let closure_7 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/rail/native/ConjurePinnedAppSheet.tsx");

export default function ConjurePinnedAppSheet(project) {
  let TableRow7;
  let TableRowIcon;
  let TableRowIcon2;
  let TableRowIcon3;
  let TableRowIcon4;
  let TableRowIcon5;
  let TableRowIcon6;
  let TableRowIcon7;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let items;
  let items2;
  let obj11;
  let obj13;
  let obj15;
  let obj16;
  let obj18;
  let obj20;
  let obj22;
  let obj8;
  project = project.project;
  const tmp = closure_7();
  let obj = project(11052);
  let result = obj.projectHasFrameSurface(project);
  let obj2 = project(11052);
  const projectHasBotSurfaceResult = obj2.projectHasBotSurface(project);
  const obj3 = project(11052);
  const result1 = obj3.projectHasProfileWidgetSurface(project);
  const canReorder = useConjureProjectInteractiveTargetsDefault(project, { connect: false }).canReorder;
  const obj4 = { dismissAccessibilityLabel: intl.string(_modDef4499.OsD9T0), children: null };
  const ActionSheet = project(7877).ActionSheet;
  intl = project(1114).intl;
  const obj5 = { style: tmp.header, children: items };
  items = [closure_4(ConjureProjectIconDefault, { project, size: "card" }), ];
  const obj6 = { variant: "heading-lg/semibold", accessibilityRole: "header", lineClamp: 1, style: tmp.title, children: project.name };
  items[1] = closure_4(project(5926).Text, obj6);
  const items1 = [closure_5(View, obj5), , , ];
  if (!result) {
    let tmp8Result;
    if (!projectHasBotSurfaceResult) {
      tmp8Result = null;
    }
    items1[1] = tmp8Result;
    let tmp9Result = null;
    const TableRowGroup2 = tmp2(7114).TableRowGroup;
    if (canReorder) {
      const obj7 = {
        label: intl5.string(_modDef4499["i/26hH"]),
        icon: closure_4(TableRowIcon4, obj8),
        onPress() {
              const obj = ActionSheetActionCreatorsDefault;
              obj.hideActionSheet(ConjurePinnedAppSheet_str);
              const obj2 = ConjureSurfaceOrderSheet;
              const result = obj2.openConjureSurfaceOrderSheet(project);
            }
      };
      const TableRow4 = tmp2(7023).TableRow;
      intl5 = tmp2(1114).intl;
      obj8 = { IconComponent: project(13814).ArrowsUpDownIcon };
      TableRowIcon4 = tmp2(7035).TableRowIcon;
      tmp9Result = tmp9(TableRow4, obj7);
    }
    const obj9 = { hasIcons: true, children: items2 };
    items2 = [tmp9Result, , ];
    const obj10 = {
      label: intl6.string(_modDef4499.jMMrDM),
      icon: closure_4(TableRowIcon5, obj11),
      onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(ConjurePinnedAppSheet_str);
          const obj2 = pinConjureApp;
          const result = obj2.openConjurePinnedAppNative(project.id, { edit: true });
        }
    };
    const TableRow5 = tmp2(7023).TableRow;
    intl6 = tmp2(1114).intl;
    obj11 = { IconComponent: project(11172).MagicWandIcon };
    TableRowIcon5 = tmp2(7035).TableRowIcon;
    items2[1] = closure_4(TableRow5, obj10);
    const obj12 = {
      label: intl7.string(_modDef4499.FzfmQ8),
      icon: closure_4(TableRowIcon6, obj13),
      onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(ConjurePinnedAppSheet_str);
          const obj2 = ConjureSettingsSheet;
          const result = obj2.openConjureProjectSettings(project.id, undefined);
        }
    };
    const TableRow6 = tmp2(7023).TableRow;
    intl7 = tmp2(1114).intl;
    obj13 = { IconComponent: project(10949).SettingsIcon };
    TableRowIcon6 = tmp2(7035).TableRowIcon;
    items2[2] = closure_4(TableRow6, obj12);
    items1[2] = closure_5(TableRowGroup2, obj9);
    const obj14 = { hasIcons: true, children: closure_4(TableRow7, obj15) };
    const TableRowGroup3 = tmp2(7114).TableRowGroup;
    obj15 = {
      label: intl8.string(_modDef4499.fQk4Zq),
      icon: closure_4(TableRowIcon7, obj16),
      onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(ConjurePinnedAppSheet_str);
          const obj2 = pinConjureApp;
          obj2.unpinConjureApp(project.id);
        }
    };
    TableRow7 = tmp2(7023).TableRow;
    intl8 = tmp2(1114).intl;
    obj16 = { IconComponent: project(15218).PinUprightSlashIcon };
    TableRowIcon7 = tmp2(7035).TableRowIcon;
    items1[3] = closure_4(TableRowGroup3, obj14);
    obj4.children = items1;
    return closure_5(ActionSheet, obj4);
  }
  let tmp9Result4 = null;
  const TableRowGroup = tmp2(7114).TableRowGroup;
  if (result) {
    const obj17 = {
      label: intl2.string(_modDef4499.qpnmTJ),
      icon: closure_4(TableRowIcon, obj18),
      onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(ConjurePinnedAppSheet_str);
          const obj2 = pinConjureApp;
          const result = obj2.openConjurePinnedAppNative(project.id, { openApp: true });
        }
    };
    const TableRow = tmp2(7023).TableRow;
    intl2 = tmp2(1114).intl;
    obj18 = { IconComponent: project(6997).AppsIcon };
    TableRowIcon = tmp2(7035).TableRowIcon;
    tmp9Result4 = tmp9(TableRow, obj17);
  }
  const items3 = [tmp9Result4, , ];
  let tmp9Result5 = null;
  if (projectHasBotSurfaceResult) {
    const obj19 = {
      label: intl3.string(_modDef4499["1IDTvc"]),
      icon: closure_4(TableRowIcon2, obj20),
      onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(ConjurePinnedAppSheet_str);
          const obj2 = pinConjureApp;
          const result = obj2.openConjurePinnedAppNative(project.id, { openBotChat: true });
        }
    };
    const TableRow2 = tmp2(7023).TableRow;
    intl3 = tmp2(1114).intl;
    obj20 = { IconComponent: project(6962).ChatIcon };
    TableRowIcon2 = tmp2(7035).TableRowIcon;
    tmp9Result5 = tmp9(TableRow2, obj19);
  }
  items3[1] = tmp9Result5;
  let tmp9Result6 = null;
  if (result1) {
    const obj21 = {
      label: intl4.string(_modDef4499["G1zp9+"]),
      icon: closure_4(TableRowIcon3, obj22),
      onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(ConjurePinnedAppSheet_str);
          const obj2 = project(dependencyMap[20]);
          const result = obj2.openOwnProfileWidgets();
        }
    };
    const TableRow3 = tmp2(7023).TableRow;
    intl4 = tmp2(1114).intl;
    obj22 = { IconComponent: project(11284).UserIcon };
    TableRowIcon3 = tmp2(7035).TableRowIcon;
    tmp9Result6 = tmp9(TableRow3, obj21);
  }
  items3[2] = tmp9Result6;
  tmp8Result = tmp8(TableRowGroup, { hasIcons: true, children: items3 });
};
export const CONJURE_PINNED_APP_SHEET_KEY = "ConjurePinnedAppSheet";
