// Module ID: 17771
// Function ID: 17772
// Name: QuestDockDragHandle
// Dependencies: [19, 17, 6269, 17665, 21, 5396, 575, 17666, 1662, 5934, 17664, 7821, 1114, 2]

// Module 17771 (QuestDockDragHandle)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import QuestConstants from "QuestConstants" /* 6269 */;
import QuestDockConstants from "QuestDockConstants" /* 17665 */;
import QuestDockGestureContext from "QuestDockGestureContext" /* 17666 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

const _modDef1662 = _mod1662;
let num, obj1, tmp3, tmp4, tmp5;

let StyleSheet;
let c9;
let closure_4;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let tmp2;
const intl2 = tmp2(1114);
const spring_spring = tmp2(5934);
const ActionSheetHeaderBar2 = tmp2(7821);
const QuestDockUtils = tmp2(17664);
({ StyleSheet, View: closure_4 } = react_native);
const QuestDockMode = QuestConstants.QuestDockMode;
let closure_5 = QuestDockConstants.QUEST_DOCK_MODE_CHANGE_PHYSICS;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
({ CLOSED: metroImportAll, SOFT_DISMISSED: c9 } = QuestDockMode);
let createStyles = createStyles_mod;
let obj = { dragHandleWrapper: obj2, dragHandle: obj3, dragHandleOverlay: obj4 };
obj2 = { bottom: undefined, zIndex: 4 };
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { alignSelf: "center", width: nativeDefault.modules.mobile.SHEET_HANDLE_WIDTH };
obj4 = { bottom: undefined };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
let closure_10 = createStyles(obj);
let closure_11 = { code: "(function QuestDockDragHandleTsx1(){let[activeQuestDockMode,QUEST_DOCK_MODE_CLOSED,QUEST_DOCK_MODE_SOFT_DISMISSED]=this.__closure;return{transform:[{translateY:activeQuestDockMode.get()!==QUEST_DOCK_MODE_CLOSED&&activeQuestDockMode.get()!==QUEST_DOCK_MODE_SOFT_DISMISSED?-4:0}]};})" };
let closure_12 = { code: "(function QuestDockDragHandleTsx2(){let[withSpring,isDefaultVariant,activeQuestDockMode,QUEST_DOCK_MODE_CLOSED,QUEST_DOCK_MODE_SOFT_DISMISSED,QUEST_DOCK_MODE_CHANGE_PHYSICS]=this.__closure;return{opacity:withSpring(isDefaultVariant||activeQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED||activeQuestDockMode.get()===QUEST_DOCK_MODE_SOFT_DISMISSED?1:0,QUEST_DOCK_MODE_CHANGE_PHYSICS)};})" };
let closure_13 = { code: "(function QuestDockDragHandleTsx3(){let[withSpring,isDefaultVariant,activeQuestDockMode,QUEST_DOCK_MODE_CLOSED,QUEST_DOCK_MODE_SOFT_DISMISSED,QUEST_DOCK_MODE_CHANGE_PHYSICS]=this.__closure;return{opacity:withSpring(!isDefaultVariant&&activeQuestDockMode.get()!==QUEST_DOCK_MODE_CLOSED&&activeQuestDockMode.get()!==QUEST_DOCK_MODE_SOFT_DISMISSED?0.5:0,QUEST_DOCK_MODE_CHANGE_PHYSICS)};})" };
const memoResult = react.memo(function QuestDockDragHandle(arg0) {
  let ActionSheetHeaderBar;
  let View;
  let isExpanded;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj3;
  let stringResult;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp33;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  let variant;
  ({ isExpanded, variant } = arg0);
  const tmp = closure_10();
  let tmp2 = require;
  const activeQuestDockMode = react.useContext(QuestDockGestureContext.QuestDockGestureContext).activeQuestDockMode;
  let obj = _mod1662;
  let items = [closure_11, activeQuestDockMode, , ];
  items[2] = metroImportAll;
  items[3] = React4;
  let c0;
  let c1;
  let c2;
  [tmp6, tmp7, tmp8, tmp9] = items;
  class QuestDockDragHandleTsx1 {
    constructor() {
      obj = closure_0;
      num = 0;
      if (closure_0.get() !== closure_1) {
        tmp = closure_2;
        num = 0;
        if (obj.get() !== closure_2) {
          num = -4;
        }
      }
      obj1 = { transform: null };
      items = [];
      items[0] = { translateY: num };
      obj1.transform = items;
      return obj1;
    }
  }
  const items1 = [tmp7, tmp8, tmp9];
  QuestDockDragHandleTsx1.__closure = items1;
  QuestDockDragHandleTsx1.__workletHash = 14362635764116;
  QuestDockDragHandleTsx1.__initData = tmp6;
  const animatedStyle = obj.useAnimatedStyle(QuestDockDragHandleTsx1);
  const items2 = [closure_12, , , , , , ];
  const useAnimatedStyle = _mod1662.useAnimatedStyle;
  _mod1662;
  items2[1] = spring_spring.withSpring;
  items2[2] = "default" === variant;
  items2[3] = activeQuestDockMode;
  items2[4] = metroImportAll;
  items2[5] = React4;
  items2[6] = closure_5;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  let c3;
  let c4;
  let c5;
  [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items2;
  class QuestDockDragHandleTsx2 {
    constructor() {
      tmp2 = closure_1;
      if (!tmp2) {
        obj = closure_2;
        tmp3 = closure_3;
        if (closure_2.get() !== closure_3) {
          tmp4 = closure_4;
          num = 0;
        }
        obj1 = { opacity: null };
        tmp5 = closure_5;
        obj1.opacity = tmp(num, closure_5);
        return obj1;
      }
      num = 1;
      return;
    }
  }
  const items3 = [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20];
  QuestDockDragHandleTsx2.__closure = items3;
  QuestDockDragHandleTsx2.__workletHash = 6741698403758;
  QuestDockDragHandleTsx2.__initData = tmp14;
  const animatedStyle1 = useAnimatedStyle(QuestDockDragHandleTsx2);
  const items4 = [closure_13, , , , , , ];
  const useAnimatedStyle2 = _mod1662.useAnimatedStyle;
  _mod1662;
  items4[1] = spring_spring.withSpring;
  items4[2] = "default" === variant;
  items4[3] = activeQuestDockMode;
  items4[4] = metroImportAll;
  items4[5] = React4;
  items4[6] = closure_5;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29] = items4;
  class QuestDockDragHandleTsx3 {
    constructor() {
      tmp2 = closure_1;
      if (!tmp2) {
        obj = closure_2;
        tmp3 = closure_3;
        if (closure_2.get() !== closure_3) {
          tmp4 = closure_4;
          num = 0.5;
        }
        obj1 = { opacity: null };
        tmp5 = closure_5;
        obj1.opacity = tmp(num, closure_5);
        return obj1;
      }
      num = 0;
      return;
    }
  }
  const items5 = [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29];
  QuestDockDragHandleTsx3.__closure = items5;
  QuestDockDragHandleTsx3.__workletHash = 7135901314132;
  QuestDockDragHandleTsx3.__initData = tmp23;
  let obj2 = { style: tmp.dragHandleWrapper, children: tmp33(View, obj3) };
  const animatedStyle2 = useAnimatedStyle2(QuestDockDragHandleTsx3);
  obj3 = { style: items6, layout: QuestDockUtils.dimensionsLayoutTransition, children: items8 };
  items6 = [tmp.dragHandle, animatedStyle];
  View = _modDef1662.View;
  const obj4 = { style: items7, children: metroRequire(ActionSheetHeaderBar, { variant: "overlay", accessibilityLabel: stringResult }) };
  items7 = [tmp.dragHandleOverlay, animatedStyle2];
  const View2 = _modDef1662.View;
  ActionSheetHeaderBar = ActionSheetHeaderBar2.ActionSheetHeaderBar;
  const intl = intl2.intl;
  const string = intl.string;
  const t = intl2.t;
  const tmp32 = React3;
  tmp33 = metroImportDefault;
  if (isExpanded) {
    stringResult = string(t["GQ+4bk"]);
  } else {
    stringResult = string(t.Yplnt6);
  }
  items8 = [metroRequire(View2, obj4), ];
  const obj5 = { style: items9, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: metroRequire(ActionSheetHeaderBar2.ActionSheetHeaderBar, { variant: "default" }) };
  items9 = [tmp.dragHandleOverlay, animatedStyle1];
  const View3 = _modDef1662.View;
  items8[1] = metroRequire(View3, obj5);
  return metroRequire(tmp32, obj2);
});
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockDragHandle.tsx");

export default memoResult;
