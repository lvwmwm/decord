// Module ID: 19583
// Function ID: 19584
// Name: ConjureProjectMoreSheet
// Dependencies: [19, 17, 5552, 21, 5398, 575, 5835, 12920, 15094, 11303, 5926, 1114, 4499, 5599, 7880, 7035, 7023, 7994, 19584, 19573, 19585, 11160, 19586, 12940, 19591, 11062, 7877, 7114, 2]
// Exports: default

// Module 19583 (ConjureProjectMoreSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import UserUtils from "UserUtils" /* 5599 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import Text_Text from "Text/Text" /* 5926 */;
import ConjureSettingsSheet from "ConjureSettingsSheet" /* 11062 */;
import ConjureProjectIconDefault from "ConjureProjectIcon" /* 11303 */;
import useConjureProjectPeople from "useConjureProjectPeople" /* 12920 */;
import openConjureShareSheetDefault from "openConjureShareSheet" /* 12940 */;
import conjureHomeProjectState from "conjureHomeProjectState" /* 15094 */;
import showConjureMoveProjectSheetDefault from "showConjureMoveProjectSheet" /* 19591 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let rows;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let size;
function MoreHeader(project) {
  let creator;
  let formatToPlainString2Result;
  let intl;
  let items;
  let items1;
  let items2;
  let obj8;
  let originalCreator;
  let tmp2Result;
  let tmp2Result3;
  let tmp2Result4;
  project = project.project;
  const tmp = closure_9();
  const obj = useConjureProjectPeople;
  const conjureProjectPeople = obj.useConjureProjectPeople(project);
  ({ creator, originalCreator } = conjureProjectPeople);
  const obj2 = conjureHomeProjectState;
  const result = obj2.conjureProjectActivityTimeLabel(project, "full");
  const obj3 = { style: tmp.header, children: items };
  items = [metroRequire(ConjureProjectIconDefault, { project, size: "card" }), ];
  const obj4 = { style: tmp.titles, children: items1 };
  items1 = [, ];
  const obj5 = { variant: "heading-lg/semibold", accessibilityRole: "header", children: project.name };
  items1[0] = metroRequire(Text_Text.Text, obj5);
  let tmp6Result = null != result || null != creator;
  if (tmp6Result) {
    let tmp8Result = null != result;
    const obj6 = { style: tmp.details, children: items2 };
    if (tmp8Result) {
      const obj7 = { variant: "body-sm/normal", color: "text-subtle", children: intl.formatToPlainString(_modDef4499.VeeFz6, obj8) };
      const Text = tmp2(5926).Text;
      intl = tmp2(1114).intl;
      obj8 = { time: result };
      tmp8Result = tmp8(Text, obj7);
    }
    items2 = [tmp8Result, , ];
    let tmp8Result3 = null != result && null != creator;
    if (tmp8Result3) {
      const obj9 = { style: tmp.dot };
      tmp8Result3 = tmp8(tmp7, obj9);
    }
    items2[1] = tmp8Result3;
    let tmp8Result4 = null != creator;
    if (tmp8Result4) {
      const obj10 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.author, children: formatToPlainString2Result };
      const Text2 = tmp2(5926).Text;
      if (null != originalCreator) {
        const intl3 = tmp2(1114).intl;
        const formatToPlainString2 = intl3.formatToPlainString;
        const obj11 = { name: tmp2Result.getName(creator), originalName: tmp2Result3.getName(originalCreator) };
        const UjN3eF = tmp9(4499).UjN3eF;
        tmp2Result = UserUtils;
        tmp2Result3 = UserUtils;
        formatToPlainString2Result = formatToPlainString2(UjN3eF, obj11);
      } else {
        const intl2 = tmp2(1114).intl;
        const formatToPlainString = intl2.formatToPlainString;
        const obj12 = { name: tmp2Result4.getName(creator) };
        const ThorDA = tmp9(4499).ThorDA;
        tmp2Result4 = UserUtils;
        formatToPlainString2Result = formatToPlainString(ThorDA, obj12);
      }
      tmp8Result4 = tmp8(Text2, obj10);
    }
    items2[2] = tmp8Result4;
    tmp6Result = tmp6(tmp7, obj6);
  }
  items1[1] = tmp6Result;
  items[1] = metroImportDefault(View, obj4);
  return metroImportDefault(View, obj3);
}
function MoreRow(row) {
  let obj4;
  let obj7;
  row = row.row;
  if ("switch" === row.kind) {
    const obj2 = { label: row.label, icon: closure_6(row(7035).TableRowIcon, obj4), value: null, onValueChange: null };
    const TableSwitchRow = row(7880).TableSwitchRow;
    obj4 = { IconComponent: row.IconComponent };
    ({ value: obj3.value, onValueChange: obj3.onValueChange } = row);
    return closure_6(TableSwitchRow, obj2);
  } else {
    let str = "default";
    if (true === row.destructive) {
      str = "danger";
    }
    let obj = {
      label: row.label,
      variant: str,
      icon: closure_6(row(7035).TableRowIcon, obj7),
      onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(ConjureProjectMoreSheet_str);
          row.onPress();
        }
    };
    const TableRow = row(7023).TableRow;
    obj7 = { IconComponent: row.IconComponent, variant: str };
    return closure_6(TableRow, obj);
  }
}
const View = react_native.View;
({ canPublishProject: closure_4, canRemixProject: hasOwnProperty } = ConjureProjectStore);
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const ConjureProjectMoreSheet_str = "ConjureProjectMoreSheet";
let createStyles = createStyles_mod;
let obj = { header: obj2, titles: obj3, details: obj4, author: { flexShrink: 1 }, dot: size };
obj2 = { gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_4 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
size = { width: 4, height: 4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_9 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectMoreSheet.tsx");

export default function ConjureProjectMoreSheet(arg0) {
  let fn;
  let fn2;
  let intl;
  let items;
  let onMakeCopy;
  let tmp11;
  ({ guildId: require, onMakeCopy } = arg0);
  const merged = Object.assign(arg0, Object.assign({ guildId: 0, onMakeCopy: 0 }));
  const project = merged.project;
  const id = project.id;
  let obj = require("conjureProjectMute");
  const isConjureProjectMuted = obj.useIsConjureProjectMuted(id);
  const canShare = onMakeCopy(merged[18])(id).canShare;
  const tmp6 = onMakeCopy(merged[19])(id);
  const obj2 = require("conjureAdminUnpublish");
  const conjureAdminUnpublishLookup = obj2.useConjureAdminUnpublishLookup(id);
  const obj3 = require("conjureRemoveApp");
  const conjureRemoveTarget = obj3.useConjureRemoveTarget(id);
  const obj4 = {
    muted: isConjureProjectMuted,
    removeTarget: conjureRemoveTarget,
    onShare: fn,
    onMakeCopy: tmp11,
    onMove() {
      const obj = { projectId: id, onMakeCopy };
      return showConjureMoveProjectSheetDefault(obj);
    },
    onOpenSettings: fn2
  };
  const conjureProjectMoreSections = require("conjureProjectMoreSections").conjureProjectMoreSections;
  require("conjureProjectMoreSections");
  const merged1 = Object.assign(merged);
  fn = undefined;
  const tmp5 = onMakeCopy;
  if (canShare) {
    fn = () => {
      const obj = { projectId: id };
      return openConjureShareSheetDefault(obj);
    };
  }
  tmp11 = undefined;
  if (closure_5(project)) {
    tmp11 = onMakeCopy;
  }
  fn2 = undefined;
  if (closure_4(project)) {
    if (!tmp6) {
      fn2 = () => {
        const obj = ConjureSettingsSheet;
        return obj.openConjureProjectSettings(id, require, merged.openChat);
      };
    }
  }
  const result = conjureProjectMoreSections(obj4);
  const obj5 = { dismissAccessibilityLabel: intl.string(tmp5(merged[12]).OsD9T0), children: items };
  const ActionSheet = tmp2(tmp3[26]).ActionSheet;
  intl = tmp2(tmp3[11]).intl;
  items = [
    closure_6(MoreHeader, { project }),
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
          return closure_1_6(closure_1_11, obj, row.key);
        })
      };
      const TableRowGroup = require("TableRowGroup").TableRowGroup;
      return closure_1_6(TableRowGroup, obj, key);
    })
  ];
  return closure_7(ActionSheet, obj5);
};
export const CONJURE_PROJECT_MORE_SHEET_KEY = "ConjureProjectMoreSheet";
