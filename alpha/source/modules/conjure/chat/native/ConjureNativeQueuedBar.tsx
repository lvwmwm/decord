// Module ID: 19875
// Function ID: 19876
// Name: ConjureNativeQueuedBar
// Dependencies: [32, 19, 17, 1392, 21, 5398, 575, 504, 19671, 1114, 4499, 7032, 5926, 12677, 11189, 14449, 13500, 7107, 2]
// Exports: default

// Module 19875 (ConjureNativeQueuedBar)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import intl8 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Text_Text from "Text/Text" /* 5926 */;
import conjureQueuedMessage from "conjureQueuedMessage" /* 19671 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1392 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let currentUser;

let c10;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj10;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
function ConjureNativeQueuedMultiBar(arg0) {
  let PressableOpacity2;
  let closure_3;
  let first1;
  let items;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let obj3;
  let queued;
  let steerable;
  ({ projectId: require, queued, currentUserId: importDefault, steerable: dependencyMap } = arg0);
  _slicedToArray = undefined;
  const tmp = closure_11();
  [first1, _slicedToArray] = react.useState(true);
  const first = queued[0];
  const intl = intl8.intl;
  let obj = { count: queued.length };
  const formatToPlainStringResult = intl.formatToPlainString(_modDef4499.FcsvKd, obj);
  const intl2 = intl8.intl;
  const stringResult = intl2.string(_modDef4499["+iqa8J"]);
  if (first1) {
    let content;
    const attachments = first.attachments;
    let num;
    if (attachments != null) {
      num = attachments.length;
    }
    if (num == null) {
      num = 0;
    }
    if ("" !== first.content) {
      content = first.content;
    } else {
      const intl3 = tmp5(1114).intl;
      content = intl3.string(tmp7(4499)["07XimM"]);
    }
    let obj2 = { style: tmp.bar, testID: "conjure-queued-bar", children: closure_9(PressableOpacity2, obj3) };
    const _HermesInternal2 = HermesInternal;
    obj3 = {
      style: tmp.header,
      accessibilityRole: "button",
      accessibilityState: { expanded: false },
      accessibilityLabel: "" + formatToPlainStringResult + ". " + content,
      testID: "conjure-queued-bar-toggle",
      onPress() {
          return closure_3(false);
        },
      children: items2
    };
    PressableOpacity2 = tmp5(7032).PressableOpacity;
    const obj4 = { style: tmp.rowMain, children: items };
    const obj5 = { variant: "body-sm/semibold", color: "text-muted", children: formatToPlainStringResult };
    items = [closure_8(Text_Text.Text, obj5), closure_8(Text_Text.Text, { variant: "body-sm/normal", color: "text-muted", accessible: false, children: "\u00B7" }), , , ];
    let tmp16Result = null;
    if (null != first.in_reply_to) {
      const obj6 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
      const ArrowAngleLeftUpIcon = tmp5(12677).ArrowAngleLeftUpIcon;
      tmp16Result = tmp16(ArrowAngleLeftUpIcon, obj6);
    }
    items[2] = tmp16Result;
    let str5 = "text-default";
    const Text = tmp5(5926).Text;
    if ("" === first.content) {
      str5 = "text-muted";
    }
    const obj7 = { variant: "body-sm/normal", color: str5, lineClamp: 1, style: tmp.contentBox, children: content };
    items[3] = closure_8(Text, obj7);
    let tmp18Result = null;
    if (num > 0) {
      const obj8 = { style: tmp.attachmentBadge, children: items1 };
      const obj9 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
      const FileIcon = tmp5(11189).FileIcon;
      items1 = [closure_8(FileIcon, obj9), ];
      const obj10 = { variant: "body-xs/medium", color: "text-muted", children: num };
      items1[1] = closure_8(Text_Text.Text, obj10);
      tmp18Result = tmp18(tmp17, obj8);
    }
    items[4] = tmp18Result;
    items2 = [closure_9(closure_6, obj4), ];
    const obj11 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
    const ChevronSmallUpIcon = tmp5(14449).ChevronSmallUpIcon;
    items2[1] = closure_8(ChevronSmallUpIcon, obj11);
    return closure_8(closure_6, obj2);
  } else {
    const obj12 = { style: tmp.bar, testID: "conjure-queued-bar", children: items5 };
    const _HermesInternal = HermesInternal;
    const obj13 = {
      style: tmp.header,
      accessibilityRole: "button",
      accessibilityState: { expanded: true },
      accessibilityLabel: "" + formatToPlainStringResult + ". " + stringResult,
      testID: "conjure-queued-bar-toggle",
      onPress() {
          return closure_3(true);
        },
      children: items4
    };
    const PressableOpacity = tmp5(7032).PressableOpacity;
    const obj14 = { style: tmp.headerText, children: items3 };
    const obj15 = { variant: "body-xs/semibold", color: "text-default", children: formatToPlainStringResult };
    items3 = [closure_8(Text_Text.Text, obj15), closure_8(Text_Text.Text, { variant: "body-xs/normal", color: "text-muted", accessible: false, children: "\u00B7" }), ];
    const obj16 = { variant: "body-xs/normal", color: "text-muted", lineClamp: 1, style: tmp.subtitle, children: stringResult };
    items3[2] = closure_8(Text_Text.Text, obj16);
    items4 = [closure_9(closure_6, obj14), ];
    const obj17 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
    const ChevronSmallDownIcon = tmp5(13500).ChevronSmallDownIcon;
    items4[1] = closure_8(ChevronSmallDownIcon, obj17);
    items5 = [closure_9(PressableOpacity, obj13), ];
    const obj18 = {
      style: tmp.scroller,
      nestedScrollEnabled: true,
      children: queued.map((message) => {
          let obj2;
          const obj = { message, steerable: dependencyMap, onAction: obj2.queuedMessageActionHandler(require, message, importDefault) };
          obj2 = conjureQueuedMessage;
          return metroImportAll(ConjureNativeQueuedRow, obj, message.render_id);
        })
    };
    items5[1] = closure_8(closure_5, obj18);
    return closure_9(closure_6, obj12);
  }
}
function ConjureNativeQueuedRow(steerable) {
  let ArrowAngleLeftUpIcon;
  let XSmallIcon;
  let attachments;
  let c1;
  let c2;
  let content;
  let fn;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let message;
  let obj11;
  let obj18;
  let obj19;
  let obj21;
  let obj22;
  let obj7;
  let showQueuedPrefix;
  let str;
  let tmp16Result4;
  let tmp19;
  let tmp28;
  let tmp3;
  let tmp5;
  ({ message, showQueuedPrefix } = steerable);
  steerable = steerable.steerable;
  if (showQueuedPrefix === undefined) {
    showQueuedPrefix = false;
  }
  let flag = steerable.isSingle;
  if (flag === undefined) {
    flag = false;
  }
  const onAction = steerable.onAction;
  c1 = undefined;
  c2 = undefined;
  const tmp = closure_11();
  ({ content, attachments } = message);
  let num;
  const in_reply_to = message.in_reply_to;
  if (attachments != null) {
    num = attachments.length;
  }
  if (num == null) {
    num = 0;
  }
  [tmp3, c1] = react.useState(false);
  _slicedToArray(react.useState(false), 2);
  [tmp5, c2] = react.useState(false);
  let stringResult = content;
  _slicedToArray(react.useState(false), 2);
  const callback = react.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.lines.length > 1), []);
  if ("" === content) {
    const intl = intl8.intl;
    stringResult = intl.string(_modDef4499["07XimM"]);
  }
  const intl2 = intl8.intl;
  const stringResult1 = intl2.string(_modDef4499.CXtLD2);
  const intl3 = intl8.intl;
  const items = [tmp.row, , ];
  const stringResult2 = intl3.string(_modDef4499.urZwpN);
  if (flag) {
    flag = tmp.rowSingle;
  }
  items[1] = flag;
  const obj = { style: items, testID: "conjure-queued-row", children: items6 };
  const tmp18 = tmp3 && tmp.rowExpanded;
  items[2] = tmp18;
  const items1 = [tmp.rowMain, ];
  let rowMainExpanded = tmp3;
  const PressableOpacity = tmp11(7032).PressableOpacity;
  if (tmp3) {
    rowMainExpanded = tmp.rowMainExpanded;
  }
  const obj2 = { style: items1, disabled: !tmp5, accessibilityRole: str, accessibilityState: tmp19, onPress: fn, children: items3 };
  items1[1] = rowMainExpanded;
  str = undefined;
  if (tmp5) {
    str = "button";
  }
  tmp19 = undefined;
  if (tmp5) {
    tmp19 = { expanded: tmp3 };
    const obj3 = { expanded: tmp3 };
  }
  fn = undefined;
  if (tmp5) {
    fn = () => _undefined((arg0) => !arg0);
  }
  let tmp16Result = null;
  if (showQueuedPrefix) {
    const obj4 = { children: items2 };
    const obj5 = { variant: "body-sm/semibold", color: "text-muted", children: intl4.string(_modDef4499["8gvVyp"]) };
    const Text = tmp11(5926).Text;
    intl4 = tmp11(1114).intl;
    items2 = [metroImportAll(Text, obj5), metroImportAll(Text_Text.Text, { variant: "body-sm/normal", color: "text-muted", accessible: false, children: "\u00B7" })];
    tmp16Result = tmp16(authStore, obj4);
  }
  items3 = [tmp16Result, , , ];
  let tmp24Result = null;
  if (null != in_reply_to) {
    let metaIconExpanded;
    if (tmp3) {
      metaIconExpanded = tmp.metaIconExpanded;
    }
    const obj6 = { style: metaIconExpanded, children: metroImportAll(ArrowAngleLeftUpIcon, obj7) };
    obj7 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
    ArrowAngleLeftUpIcon = tmp11(12677).ArrowAngleLeftUpIcon;
    tmp24Result = tmp24(tmp17, obj6);
  }
  items3[1] = tmp24Result;
  if ("" === content) {
    const obj8 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, style: tmp.contentBox, children: intl5.string(_modDef4499["07XimM"]) };
    const Text2 = tmp11(5926).Text;
    intl5 = tmp11(1114).intl;
    tmp16Result4 = metroImportAll(Text2, obj8);
    tmp28 = metroImportAll;
  } else {
    tmp28 = metroImportAll;
    const obj9 = { style: tmp.contentBox, children: items4 };
    const obj10 = { style: tmp.measure, pointerEvents: "none", accessible: false, importantForAccessibility: "no-hide-descendants", children: metroImportAll(Text_Text.Text, obj11) };
    obj11 = { variant: "body-sm/normal", color: "text-default", onTextLayout: callback, children: content };
    items4 = [metroImportAll(metroRequire, obj10), ];
    const Text3 = tmp11(5926).Text;
    const obj12 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: content };
    items4[1] = tmp28(Text3, obj12);
    tmp16Result4 = tmp16(tmp17, obj9);
  }
  items3[2] = tmp16Result4;
  let tmp16Result5 = null;
  if (num > 0) {
    const obj13 = { style: tmp.attachmentBadge, children: items5 };
    const obj14 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
    const FileIcon = tmp11(11189).FileIcon;
    items5 = [tmp28(FileIcon, obj14), ];
    const obj15 = { variant: "body-xs/medium", color: "text-muted", children: num };
    items5[1] = tmp28(Text_Text.Text, obj15);
    tmp16Result5 = tmp16(tmp17, obj13);
  }
  items3[3] = tmp16Result5;
  items6 = [React4(PressableOpacity, obj2), ];
  let tmp16Result6 = null;
  if (null != onAction) {
    let tmp28Result = null;
    const obj16 = { style: tmp.actions, children: items7 };
    if (steerable) {
      const obj17 = {
        style: tmp.sendNowButton,
        hitSlop: 8,
        accessibilityRole: "button",
        accessibilityLabel: intl6.formatToPlainString(_modDef4499["/te74h"], obj18),
        testID: "conjure-queued-row-steer",
        onPress() {
              return onAction("steer");
            },
        children: tmp28(Text_Text.Text, obj19)
      };
      const PressableOpacity2 = tmp11(7032).PressableOpacity;
      intl6 = tmp11(1114).intl;
      obj18 = { action: stringResult1, message: stringResult };
      obj19 = { variant: "body-xs/medium", color: "text-default", children: stringResult1 };
      tmp28Result = tmp28(PressableOpacity2, obj17);
    }
    items7 = [tmp28Result, ];
    const obj20 = {
      style: tmp.removeButton,
      hitSlop: 8,
      accessibilityRole: "button",
      accessibilityLabel: intl7.formatToPlainString(_modDef4499["/te74h"], obj21),
      testID: "conjure-queued-row-remove",
      onPress() {
          return onAction("cancel");
        },
      children: tmp28(XSmallIcon, obj22)
    };
    const PressableOpacity3 = tmp11(7032).PressableOpacity;
    intl7 = tmp11(1114).intl;
    obj21 = { action: stringResult2, message: stringResult };
    obj22 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
    XSmallIcon = tmp11(7107).XSmallIcon;
    items7[1] = tmp28(PressableOpacity3, obj20);
    tmp16Result6 = tmp16(tmp17, obj16);
  }
  items6[1] = tmp16Result6;
  return React4(metroRequire, obj);
}
let _slicedToArray = _slicedToArray_mod;
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportAll, jsxs: c9, Fragment: c10 } = Fragment);
let createStyles = createStyles_mod;
let obj = { bar: obj2, header: obj3, headerText: obj4, subtitle: { flex: 1 }, scroller: { maxHeight: 168 }, row: obj5, rowSingle: { borderTopWidth: 0 }, rowExpanded: { alignItems: "flex-start" }, rowMain: obj6, rowMainExpanded: { alignItems: "flex-start" }, metaIconExpanded: obj7, contentBox: { flex: 1, minWidth: 0 }, measure: { position: "absolute", left: 0, right: 0, opacity: 0 }, attachmentBadge: obj8, actions: obj9, sendNowButton: obj10, removeButton: size };
obj2 = { borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_MUTED, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 };
obj4 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minWidth: 0 };
obj5 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
obj6 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minWidth: 0 };
obj7 = { marginTop: nativeDefault.space.PX_4 };
obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj9 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj10 = { paddingVertical: nativeDefault.space.PX_4, paddingHorizontal: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.round };
size = { alignItems: "center", justifyContent: "center", width: nativeDefault.space.PX_24, height: nativeDefault.space.PX_24, borderRadius: nativeDefault.radii.round };
let closure_11 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeQueuedBar.tsx");

export default function ConjureNativeQueuedBar(arg0) {
  let obj5;
  let projectId;
  let queued;
  let tmp2Result;
  ({ projectId, queued } = arg0);
  const items = [UserStore];
  const tmp = closure_11();
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const obj2 = conjureQueuedMessage;
  const conjureQueuedSteerable = obj2.useConjureQueuedSteerable(projectId);
  const obj3 = conjureQueuedMessage;
  const announceQueuedMessages = obj3.useAnnounceQueuedMessages(queued);
  if (0 === queued.length) {
    return null;
  } else if (1 === queued.length) {
    const first = queued[0];
    const obj4 = { style: tmp.bar, testID: "conjure-queued-bar", children: metroImportAll(ConjureNativeQueuedRow, obj5) };
    obj5 = { message: first, steerable: conjureQueuedSteerable, showQueuedPrefix: true, isSingle: true, onAction: tmp2Result.queuedMessageActionHandler(projectId, first, stateFromStores) };
    tmp2Result = conjureQueuedMessage;
    return metroImportAll(metroRequire, obj4);
  } else {
    const obj6 = { projectId, queued, currentUserId: stateFromStores, steerable: conjureQueuedSteerable };
    return metroImportAll(ConjureNativeQueuedMultiBar, obj6);
  }
};
