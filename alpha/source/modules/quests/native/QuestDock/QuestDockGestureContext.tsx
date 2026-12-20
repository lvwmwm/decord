// Module ID: 17546
// Function ID: 17547
// Name: QuestDockGestureContext
// Dependencies: [19, 17543, 6173, 17545, 21, 7511, 1502, 1661, 17547, 1636, 17544, 13323, 2]

// Module 17546 (QuestDockGestureContext)
import Fragment from "Fragment" /* 21 */;
import QuestConstants from "QuestConstants" /* 6173 */;
import subscribeToWindowDimensionsDefault from "subscribeToWindowDimensions" /* 13323 */;
import QuestDockConstants from "QuestDockConstants" /* 17545 */;
import react from "react" /* 19 */;
import QuestDockStore from "QuestDockStore" /* 17543 */;
import "ReanimatedHelperTypes";
import ReanimatedHelperTypes_mod from "ReanimatedHelperTypes" /* 7511 */;
import size_mod from "module_2" /* 2 */;

let ReanimatedHelperTypes;
const QuestDockMode = QuestConstants.QuestDockMode;
const height = QuestDockConstants.QUEST_DOCK_COLLAPSED_HEIGHT;
const jsx = Fragment.jsx;
const obj = { questDockWrapperSpecs: ReanimatedHelperTypes.createFakeSharedValue({ width: 0, height: 0, x: 0, y: 0, prevDeltaY: 0 }), windowDimensions: ReanimatedHelperTypes.createFakeSharedValue({ width: 0, height: 0, maxContentHeight: 0, landscape: false }), activeQuestDockMode: ReanimatedHelperTypes.createFakeSharedValue(QuestDockMode.COLLAPSED), minExpandedContentHeight: ReanimatedHelperTypes.createFakeSharedValue(0), contentScrollOffset: ReanimatedHelperTypes.createFakeSharedValue(null), panGestureRef: { current: "fileFinishedImporting" } };
const createContext = react.createContext;
ReanimatedHelperTypes = ReanimatedHelperTypes_mod;
const context = createContext(obj);
const memoResult = react.memo(function QuestDockGestureContextProviderInner(children) {
  let left;
  let obj7;
  let right;
  let sharedValue;
  let sharedValue2;
  let sharedValue3;
  let sharedValue4;
  let creativeId = children.creativeId;
  const expandedHeight = children.expandedHeight;
  size = sharedValue3.useMemo(sharedValue(sharedValue2[6]).getWindowDimensions, []);
  const size1 = { width: size.width, height: size.height, landscape: size.width > size.height, maxContentHeight: size.height };
  const obj2 = sharedValue(sharedValue2[7]);
  sharedValue = obj2.useSharedValue(size1);
  const obj4 = sharedValue(sharedValue2[8]);
  const youBarHorizontalMargin = obj4.useYouBarHorizontalMargin();
  const obj5 = sharedValue(sharedValue2[9]);
  const safeAreaInsets = obj5.getSafeAreaInsets();
  ({ left, right } = safeAreaInsets);
  const size2 = { width: obj7.getQuestDockCollapsedWidth(size.width, left, right, youBarHorizontalMargin), height, x: 0, y: -8, prevDeltaY: 0 };
  const useSharedValue = sharedValue(sharedValue2[7]).useSharedValue;
  sharedValue(sharedValue2[7]);
  obj7 = sharedValue(sharedValue2[10]);
  const sharedValue1 = useSharedValue(size2);
  const useSharedValue2 = sharedValue(sharedValue2[7]).useSharedValue;
  sharedValue(sharedValue2[7]);
  const isSoftDismissed = sharedValue(sharedValue2[10]).isSoftDismissed;
  const getQuestDockSoftDismissedAt = sharedValue4.getQuestDockSoftDismissedAt;
  sharedValue(sharedValue2[10]);
  if (creativeId == null) {
    creativeId = null;
  }
  sharedValue2 = useSharedValue2(isSoftDismissed(getQuestDockSoftDismissedAt(creativeId)) ? tmp12.SOFT_DISMISSED : tmp12.COLLAPSED);
  const tmp2Result = sharedValue(sharedValue2[7]);
  sharedValue3 = tmp2Result.useSharedValue(expandedHeight);
  const tmp2Result2 = sharedValue(sharedValue2[7]);
  sharedValue4 = tmp2Result2.useSharedValue(null);
  const panGestureRef = obj.useRef(undefined);
  const items = [sharedValue];
  const effect = obj.useEffect(() => subscribeToWindowDimensionsDefault((arg0) => {
    let width;
    ({ width, height } = arg0);
    size = { width, height, landscape: width > height, maxContentHeight: height };
    const result = sharedValue.set(size);
  }), items);
  const items1 = [sharedValue, sharedValue1, sharedValue2, sharedValue3, sharedValue4];
  return <context.Provider value={sharedValue3.useMemo(() => ({ windowDimensions: sharedValue, questDockWrapperSpecs: sharedValue1, activeQuestDockMode: sharedValue2, minExpandedContentHeight: sharedValue3, contentScrollOffset: sharedValue4, panGestureRef }), items1)}>{arg0.children}</context.Provider>;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockGestureContext.tsx");

export const QuestDockGestureContext = context;
export const QuestDockGestureContextProvider = memoResult;
