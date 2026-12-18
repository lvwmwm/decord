// Module ID: 19373
// Function ID: 19374
// Name: ConjureProjectMoreSheet
// Dependencies: [19, 17, 19374, 5481, 21, 5327, 575, 5764, 12631, 14789, 10996, 5855, 1114, 4462, 5527, 7807, 6964, 6952, 7919, 15347, 19375, 19326, 19376, 12773, 19377, 12607, 19385, 19392, 7804, 7043, 2]
// Exports: default

// Module 19373 (ConjureProjectMoreSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4462 from "module_4462" /* 4462 */;
import UserUtils from "UserUtils" /* 5527 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import Text_Text from "Text/Text" /* 5855 */;
import ConjureProjectIconDefault from "ConjureProjectIcon" /* 10996 */;
import openConjureShareSheetDefault from "openConjureShareSheet" /* 12607 */;
import useConjureProjectPeople from "useConjureProjectPeople" /* 12631 */;
import conjureHomeProjectState from "conjureHomeProjectState" /* 14789 */;
import showConjureMoveProjectSheetDefault from "showConjureMoveProjectSheet" /* 19385 */;
import ConjureSettingsSheet from "ConjureSettingsSheet" /* 19392 */;
import react from "react" /* 19 */;
import conjureDesignFeedbackStore from "conjureDesignFeedbackStore" /* 19374 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5481 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let rows;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let size;
function MoreHeader(project) {
  let ThorDA;
  let formatToPlainString;
  let intl;
  let items;
  let items1;
  let items2;
  let obj11;
  let obj8;
  let tmp2Result;
  project = project.project;
  const tmp = closure_12();
  const obj = useConjureProjectPeople;
  const creator = obj.useConjureProjectPeople(project).creator;
  const obj2 = conjureHomeProjectState;
  const result = obj2.conjureProjectActivityTimeLabel(project, "full");
  const obj3 = { style: tmp.header, children: items };
  items = [React4(ConjureProjectIconDefault, { project, size: "card" }), ];
  const obj4 = { style: tmp.titles, children: items1 };
  items1 = [, ];
  const obj5 = { variant: "heading-lg/semibold", accessibilityRole: "header", children: project.name };
  items1[0] = React4(Text_Text.Text, obj5);
  let tmp5Result = null != result || null != creator;
  if (tmp5Result) {
    let tmp7Result = null != result;
    const obj6 = { style: tmp.details, children: items2 };
    if (tmp7Result) {
      const obj7 = { variant: "body-sm/normal", color: "text-subtle", children: intl.formatToPlainString(_modDef4462.VeeFz6, obj8) };
      const Text = tmp2(5855).Text;
      intl = tmp2(1114).intl;
      obj8 = { time: result };
      tmp7Result = tmp7(Text, obj7);
    }
    items2 = [tmp7Result, , ];
    let tmp7Result3 = null != result && null != creator;
    if (tmp7Result3) {
      const obj9 = { style: tmp.dot };
      tmp7Result3 = tmp7(tmp6, obj9);
    }
    items2[1] = tmp7Result3;
    let tmp7Result4 = null != creator;
    if (tmp7Result4) {
      const obj10 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.author, children: formatToPlainString(ThorDA, obj11) };
      const Text2 = tmp2(5855).Text;
      const intl2 = tmp2(1114).intl;
      formatToPlainString = intl2.formatToPlainString;
      obj11 = { name: tmp2Result.getName(creator) };
      ThorDA = tmp8(4462).ThorDA;
      tmp2Result = UserUtils;
      tmp7Result4 = tmp7(Text2, obj10);
    }
    items2[2] = tmp7Result4;
    tmp5Result = tmp5(tmp6, obj6);
  }
  items1[1] = tmp5Result;
  items[1] = authStore(View, obj4);
  return authStore(View, obj3);
}
function MoreRow(row) {
  let obj4;
  let obj7;
  row = row.row;
  if ("switch" === row.kind) {
    ({ label: obj3.label, subLabel: obj3.subLabel } = row);
    const obj2 = {
      label: null,
      subLabel: null,
      icon: closure_9(row(6964).TableRowIcon, obj4),
      value: null,
      disabled: null,
      onValueChange(arg0) {
          const tmp = arg0 && true === row.closesOnEnable;
          if (tmp) {
            const obj = ActionSheetActionCreatorsDefault;
            obj.hideActionSheet(ConjureProjectMoreSheet_str);
          }
          row.onValueChange(arg0);
        }
    };
    const TableSwitchRow = row(7807).TableSwitchRow;
    obj4 = { IconComponent: row.IconComponent };
    ({ value: obj3.value, disabled: obj3.disabled } = row);
    return closure_9(TableSwitchRow, obj2);
  } else {
    let str = "default";
    if (true === row.destructive) {
      str = "danger";
    }
    let tmp = closure_9;
    let obj = {
      label: row.label,
      variant: str,
      icon: closure_9(row(6964).TableRowIcon, obj7),
      onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(ConjureProjectMoreSheet_str);
          row.onPress();
        }
    };
    const TableRow = row(6952).TableRow;
    obj7 = { IconComponent: row.IconComponent, variant: str };
    return closure_9(TableRow, obj);
  }
}
const View = react_native.View;
({ enterConjureDesignFeedback: closure_4, exitConjureDesignFeedback: hasOwnProperty, useConjureDesignFeedback: metroRequire } = conjureDesignFeedbackStore);
({ canPublishProject: metroImportDefault, canRemixProject: metroImportAll } = ConjureProjectStore);
({ jsx: c9, jsxs: c10 } = Fragment);
const ConjureProjectMoreSheet_str = "ConjureProjectMoreSheet";
let createStyles = createStyles_mod;
let obj = { header: obj2, titles: obj3, details: obj4, author: { flexShrink: 1 }, dot: size };
obj2 = { gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_4 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
size = { width: 4, height: 4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_12 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectMoreSheet.tsx");

export default function ConjureProjectMoreSheet(onMakeCopy) {
  let canAnnotate;
  let fn;
  let fn2;
  let intl;
  let items;
  let tmp12;
  let tmp13;
  function onToggle(arg0) {
    let tmp4;
    const tmp = arg0;
    if (tmp) {
      tmp4 = React3(id);
    } else {
      tmp4 = hasOwnProperty(id);
    }
    return tmp4;
  }
  ({ guildId: require, canAnnotate } = onMakeCopy);
  if (canAnnotate === undefined) {
    canAnnotate = false;
  }
  onMakeCopy = onMakeCopy.onMakeCopy;
  const merged = Object.assign(onMakeCopy, Object.assign({ guildId: 0, canAnnotate: 0, onMakeCopy: 0 }));
  const project = merged.project;
  const id = project.id;
  let obj = require("conjureProjectMute");
  const isConjureProjectMuted = obj.useIsConjureProjectMuted(id);
  const active = closure_6(id).active;
  const obj2 = require("conjurePreviewControlLease");
  const conjureControlActive = obj2.useConjureControlActive(id);
  const canShare = onMakeCopy(merged[20])(id).canShare;
  const tmp7 = onMakeCopy(merged[21])(id);
  const obj3 = require("conjureAdminUnpublish");
  const conjureAdminUnpublishLookup = obj3.useConjureAdminUnpublishLookup(id);
  const obj4 = require("conjureRemoveApp");
  const conjureRemoveTarget = obj4.useConjureRemoveTarget(id);
  const obj5 = {
    muted: isConjureProjectMuted,
    removeTarget: conjureRemoveTarget,
    onShare: fn,
    onMakeCopy: tmp12,
    onMove() {
      const obj = { projectId: id, onMakeCopy };
      return showConjureMoveProjectSheetDefault(obj);
    },
    onOpenSettings: fn2,
    annotate: tmp13
  };
  const conjureProjectMoreSections = require("conjureProjectMoreSections").conjureProjectMoreSections;
  require("conjureProjectMoreSections");
  const merged1 = Object.assign(merged);
  fn = undefined;
  const tmp6 = onMakeCopy;
  if (canShare) {
    fn = () => {
      const obj = { projectId: id };
      return openConjureShareSheetDefault(obj);
    };
  }
  tmp12 = undefined;
  if (closure_8(project)) {
    tmp12 = onMakeCopy;
  }
  fn2 = undefined;
  if (closure_7(project)) {
    if (!tmp7) {
      fn2 = () => {
        const obj = ConjureSettingsSheet;
        return obj.openConjureProjectSettings(id, require, merged.openChat);
      };
    }
  }
  tmp13 = null;
  if (canAnnotate) {
    tmp13 = { active, busy: conjureControlActive, onToggle };
    const obj6 = { active, busy: conjureControlActive, onToggle };
  }
  const result = conjureProjectMoreSections(obj5);
  const obj7 = { dismissAccessibilityLabel: intl.string(tmp6(merged[13]).OsD9T0), children: items };
  const ActionSheet = tmp2(tmp3[28]).ActionSheet;
  intl = tmp2(tmp3[12]).intl;
  items = [
    closure_9(MoreHeader, { project }),
    result.map((rows) => {
      let key;
      let title;
      rows = rows.rows;
      ({ key, title } = rows);
      let obj = {
        title,
        hasIcons: true,
        children: rows.map((row) => {
          const obj = { row };
          return closure_1_9(closure_1_14, obj, row.key);
        })
      };
      const TableRowGroup = require("TableRowGroup").TableRowGroup;
      return closure_1_9(TableRowGroup, obj, key);
    })
  ];
  return closure_10(ActionSheet, obj7);
};
export const CONJURE_PROJECT_MORE_SHEET_KEY = "ConjureProjectMoreSheet";
