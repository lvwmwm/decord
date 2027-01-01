// Module ID: 19651
// Function ID: 19652
// Name: ConjureProjectMoreSheet
// Dependencies: [19, 17, 7995, 5552, 21, 5398, 575, 5835, 11493, 15208, 11325, 5926, 1114, 4499, 5599, 7880, 7035, 7023, 7999, 19652, 19641, 19653, 11186, 504, 11052, 19654, 13079, 19659, 11074, 11044, 7877, 19664, 7114, 2]
// Exports: default

// Module 19651 (ConjureProjectMoreSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import UserUtils from "UserUtils" /* 5599 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import Text_Text from "Text/Text" /* 5926 */;
import pinConjureApp from "pinConjureApp" /* 11044 */;
import ConjureSettingsSheet from "ConjureSettingsSheet" /* 11074 */;
import ConjureProjectIconDefault from "ConjureProjectIcon" /* 11325 */;
import useConjureProjectPeople from "useConjureProjectPeople" /* 11493 */;
import openConjureShareSheetDefault from "openConjureShareSheet" /* 13079 */;
import conjureHomeProjectState from "conjureHomeProjectState" /* 15208 */;
import showConjureMoveProjectSheetDefault from "showConjureMoveProjectSheet" /* 19659 */;
import react from "react" /* 19 */;
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore" /* 7995 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let rows;

let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let size;
function close() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(ConjureProjectMoreSheet_str);
}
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
  const tmp = closure_10();
  const obj = useConjureProjectPeople;
  const conjureProjectPeople = obj.useConjureProjectPeople(project);
  ({ creator, originalCreator } = conjureProjectPeople);
  const obj2 = conjureHomeProjectState;
  const result = obj2.conjureProjectActivityTimeLabel(project, "full");
  const obj3 = { style: tmp.header, children: items };
  items = [metroImportDefault(ConjureProjectIconDefault, { project, size: "card" }), ];
  const obj4 = { style: tmp.titles, children: items1 };
  items1 = [, ];
  const obj5 = { variant: "heading-lg/semibold", accessibilityRole: "header", children: project.name };
  items1[0] = metroImportDefault(Text_Text.Text, obj5);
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
        const LF5BJo = tmp9(4499).LF5BJo;
        tmp2Result = UserUtils;
        tmp2Result3 = UserUtils;
        formatToPlainString2Result = formatToPlainString2(LF5BJo, obj11);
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
  items[1] = metroImportAll(View, obj4);
  return metroImportAll(View, obj3);
}
function MoreRow(row) {
  let obj4;
  let obj7;
  row = row.row;
  if ("switch" === row.kind) {
    const obj2 = { label: row.label, icon: closure_7(row(7035).TableRowIcon, obj4), value: null, onValueChange: null };
    const TableSwitchRow = row(7880).TableSwitchRow;
    obj4 = { IconComponent: row.IconComponent };
    ({ value: obj3.value, onValueChange: obj3.onValueChange } = row);
    return closure_7(TableSwitchRow, obj2);
  } else {
    let str = "default";
    if (true === row.destructive) {
      str = "danger";
    }
    let obj = {
      label: row.label,
      variant: str,
      disabled: true === row.disabled,
      icon: closure_7(row(7035).TableRowIcon, obj7),
      onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(ConjureProjectMoreSheet_str);
          row.onPress();
        }
    };
    const TableRow = row(7023).TableRow;
    obj7 = { IconComponent: row.IconComponent, variant: str };
    return closure_7(TableRow, obj);
  }
}
const View = react_native.View;
({ canPublishProject: hasOwnProperty, canRemixProject: metroRequire } = ConjureProjectStore);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const ConjureProjectMoreSheet_str = "ConjureProjectMoreSheet";
let createStyles = createStyles_mod;
let obj = { header: obj2, titles: obj3, details: obj4, author: { flexShrink: 1 }, dot: size };
obj2 = { gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_4 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
size = { width: 4, height: 4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_10 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectMoreSheet.tsx");

export default function ConjureProjectMoreSheet(presence) {
  let fn;
  let fn2;
  let intl;
  let items2;
  let onMakeCopy;
  let tmp13;
  let tmp14;
  function onOpen() {
    const obj = pinConjureApp;
    return obj.openConjurePinnedAppNative(id);
  }
  function onPin() {
    const obj = pinConjureApp;
    return obj.pinConjureApp(id, project.name);
  }
  function onUnpin() {
    const obj = pinConjureApp;
    return obj.unpinConjureApp(id);
  }
  ({ guildId: require, onMakeCopy } = presence);
  presence = presence.presence;
  const merged = Object.assign(presence, Object.assign({ guildId: 0, onMakeCopy: 0, presence: 0 }));
  const project = merged.project;
  const id = project.id;
  let obj = require("conjureProjectMute");
  const isConjureProjectMuted = obj.useIsConjureProjectMuted(id);
  const canShare = onMakeCopy(merged[19])(id).canShare;
  const tmp6 = onMakeCopy(merged[20])(id);
  const obj2 = require("conjureAdminUnpublish");
  const conjureAdminUnpublishLookup = obj2.useConjureAdminUnpublishLookup(id);
  const obj3 = require("conjureRemoveApp");
  const conjureRemoveTarget = obj3.useConjureRemoveTarget(id);
  const items = [id];
  const items1 = [id];
  const obj4 = require("get initialized");
  const stateFromStores = obj4.useStateFromStores(items, () => ConjurePinnedAppsStore.isPinned(id), items1);
  const obj5 = require("conjurePinnableProject");
  const result = obj5.canPinConjureProjectToRail(project);
  const obj6 = {
    muted: isConjureProjectMuted,
    removeTarget: conjureRemoveTarget,
    onShare: fn,
    onMakeCopy: tmp13,
    onMove() {
      const obj = { projectId: id, onMakeCopy };
      return showConjureMoveProjectSheetDefault(obj);
    },
    onOpenSettings: fn2,
    railPin: tmp14
  };
  const conjureProjectMoreSections = require("conjureProjectMoreSections").conjureProjectMoreSections;
  require("conjureProjectMoreSections");
  const merged1 = Object.assign(merged);
  fn = undefined;
  if (canShare) {
    fn = () => {
      const obj = { projectId: id };
      return openConjureShareSheetDefault(obj);
    };
  }
  tmp13 = undefined;
  if (closure_6(project)) {
    tmp13 = onMakeCopy;
  }
  fn2 = undefined;
  if (closure_5(project)) {
    if (!tmp6) {
      fn2 = () => {
        const obj = ConjureSettingsSheet;
        return obj.openConjureProjectSettings(id, require, merged.openChat);
      };
    }
  }
  if (result) {
    tmp14 = { pinned: stateFromStores, onOpen, onPin, onUnpin };
    const obj7 = { pinned: stateFromStores, onOpen, onPin, onUnpin };
  } else {
    tmp14 = null;
  }
  const result1 = conjureProjectMoreSections(obj6);
  const obj8 = { dismissAccessibilityLabel: intl.string(onMakeCopy(merged[13]).OsD9T0), children: items2 };
  const ActionSheet = tmp2(tmp3[30]).ActionSheet;
  intl = tmp2(tmp3[12]).intl;
  items2 = [closure_7(MoreHeader, { project }), , ];
  let tmp16Result = null;
  const tmp15 = closure_8;
  const tmp16 = closure_7;
  if (null != presence) {
    const obj13 = { project, previewApplicationId: null, previewFrameId: null, inSheet: true, onBeforeOpen: close };
    ({ previewApplicationId: obj9.previewApplicationId, previewFrameId: obj9.previewFrameId } = presence);
    tmp16Result = tmp16(tmp5(tmp3[31]), obj13);
  }
  items2[1] = tmp16Result;
  items2[2] = result1.map((rows) => {
    let key;
    let title;
    rows = rows.rows;
    ({ key, title } = rows);
    let obj = {
      title,
      hasIcons: true,
      children: rows.map((row) => {
        const obj = { row };
        return closure_1_7(closure_1_13, obj, row.key);
      })
    };
    const TableRowGroup = require("TableRowGroup").TableRowGroup;
    return closure_1_7(TableRowGroup, obj, key);
  });
  return tmp15(ActionSheet, obj8);
};
export const CONJURE_PROJECT_MORE_SHEET_KEY = "ConjureProjectMoreSheet";
