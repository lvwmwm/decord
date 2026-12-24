// Module ID: 17782
// Function ID: 17783
// Name: QuestDockBlurredHeaderPlaceholder
// Dependencies: [19, 17, 6269, 17665, 21, 5396, 17666, 17783, 1662, 6119, 2]

// Module 17782 (QuestDockBlurredHeaderPlaceholder)
import react_native from "react-native" /* 17 */;
import _modDef1662 from "module_1662" /* 1662 */;
import FastImageDefault from "FastImage" /* 6119 */;
import QuestConstants from "QuestConstants" /* 6269 */;
import _slicedToArray from "_slicedToArray" /* 17783 */;
import react from "react" /* 19 */;
import QuestDockConstants from "QuestDockConstants" /* 17665 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT;
let QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
const StyleSheet = react_native.StyleSheet;
const QuestDockMode = QuestConstants.QuestDockMode;
({ QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT, QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED } = QuestDockConstants);
({ jsx: metroRequire, Fragment: metroImportDefault, jsxs: metroImportAll } = Fragment);
const EXPANDED = QuestDockMode.EXPANDED;
let createStyles = createStyles_mod;
let obj = { imageContainer: obj2, overlay: obj3 };
obj2 = { overflow: "hidden", height: QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT, top: -QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED };
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { backgroundColor: "rgba(38, 39, 50, 0.3)", height: QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
let closure_10 = createStyles(obj);
let closure_11 = { code: "(function QuestDockBlurredHeaderPlaceholderTsx1(){let[activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED,QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED,questDockWrapperSpecs]=this.__closure;return{left:activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?-QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED:0,width:questDockWrapperSpecs.get().width+QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED};})" };
const memoResult = react.memo(function QuestDockBlurredHeaderPlaceholder(arg0) {
  let activeQuestDockMode;
  let items3;
  let items4;
  let items5;
  let layoutAnimatedStyle;
  let layoutAnimation;
  let obj4;
  let opacityAnimatedStyle;
  let placeholder;
  let questDockWrapperSpecs;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  ({ opacityAnimatedStyle, placeholder } = arg0);
  ({ layoutAnimation, layoutAnimatedStyle } = arg0);
  const context = react.useContext(placeholder(17666).QuestDockGestureContext);
  const items = [placeholder];
  ({ questDockWrapperSpecs, activeQuestDockMode } = context);
  const memo = react.useMemo(() => {
    let obj2;
    const obj = { uri: obj2.thumbHashToDataURL(Uint8Array.from(atob(placeholder), (str) => str.charCodeAt(0))) };
    obj2 = _slicedToArray;
    return obj;
  }, items);
  const tmp4 = closure_10();
  let obj = placeholder(1662);
  const items1 = [closure_11, activeQuestDockMode, EXPANDED, QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED, questDockWrapperSpecs];
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp5, tmp6, tmp7, tmp8, tmp9] = items1;
  class QuestDockBlurredHeaderPlaceholderTsx1 {
    constructor() {
      let num = 0;
      if (_undefined.get() === c1) {
        num = -c2;
      }
      const obj = { left: num, width: _undefined2.get().width + c2 };
      return obj;
    }
  }
  const items2 = [tmp6, tmp7, tmp8, tmp9];
  QuestDockBlurredHeaderPlaceholderTsx1.__closure = items2;
  QuestDockBlurredHeaderPlaceholderTsx1.__workletHash = 5732877332781;
  QuestDockBlurredHeaderPlaceholderTsx1.__initData = tmp5;
  let obj2 = { children: items4 };
  const animatedStyle = obj.useAnimatedStyle(QuestDockBlurredHeaderPlaceholderTsx1);
  const obj3 = { style: items3, layout: layoutAnimation, children: closure_6(FastImageDefault, obj4) };
  items3 = [tmp4.imageContainer, layoutAnimatedStyle, animatedStyle, opacityAnimatedStyle];
  const View = _modDef1662.View;
  obj4 = { source: memo, style: StyleSheet.absoluteFill };
  items4 = [closure_6(View, obj3), ];
  const obj5 = { style: items5 };
  items5 = [tmp4.overlay, opacityAnimatedStyle];
  items4[1] = closure_6(_modDef1662.View, obj5);
  return closure_8(closure_7, obj2);
});
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockBlurredHeaderPlaceholder.tsx");

export default memoResult;
