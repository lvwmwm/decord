// Module ID: 17236
// Function ID: 17237
// Name: QuestDockGestureContext
// Dependencies: [19, 17233, 6106, 17235, 21, 7444, 1500, 1659, 17237, 1634, 17234, 13019, 2]

// Module 17236 (QuestDockGestureContext)
import Fragment from "Fragment" /* 21 */;
import QuestConstants from "QuestConstants" /* 6106 */;
import subscribeToWindowDimensionsDefault from "subscribeToWindowDimensions" /* 13019 */;
import QuestDockConstants from "QuestDockConstants" /* 17235 */;
import react from "react" /* 19 */;
import QuestDockStore from "QuestDockStore" /* 17233 */;
import "ReanimatedHelperTypes";
import ReanimatedHelperTypes_mod from "ReanimatedHelperTypes" /* 7444 */;
import size_mod from "module_2" /* 2 */;

let ReanimatedHelperTypes;
const QuestDockMode = QuestConstants.QuestDockMode;
const height = QuestDockConstants.QUEST_DOCK_COLLAPSED_HEIGHT;
const jsx = Fragment.jsx;
const obj = { questDockWrapperSpecs: ReanimatedHelperTypes.createFakeSharedValue({ width: 0, height: 0, x: 0, y: 0, prevDeltaY: 0 }), windowDimensions: ReanimatedHelperTypes.createFakeSharedValue({ width: 0, height: 0, maxContentHeight: 0, landscape: false }), activeQuestDockMode: ReanimatedHelperTypes.createFakeSharedValue(QuestDockMode.COLLAPSED), minExpandedContentHeight: ReanimatedHelperTypes.createFakeSharedValue(0) };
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
  let creativeId = children.creativeId;
  const expandedHeight = children.expandedHeight;
  size = sharedValue3.useMemo(sharedValue(sharedValue2[6]).getWindowDimensions, []);
  const size1 = { width: size.width, height: size.height, landscape: size.width > size.height, maxContentHeight: size.height };
  const obj2 = sharedValue(sharedValue2[7]);
  const tmp2 = sharedValue;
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
  const getQuestDockSoftDismissedAt = QuestDockStore.getQuestDockSoftDismissedAt;
  sharedValue(sharedValue2[10]);
  const tmp3 = sharedValue2;
  if (creativeId == null) {
    creativeId = null;
  }
  sharedValue2 = useSharedValue2(isSoftDismissed(getQuestDockSoftDismissedAt(creativeId)) ? tmp12.SOFT_DISMISSED : tmp12.COLLAPSED);
  const tmp2Result = tmp2(tmp3[7]);
  sharedValue3 = tmp2Result.useSharedValue(expandedHeight);
  const items = [sharedValue];
  const effect = obj.useEffect(() => subscribeToWindowDimensionsDefault((arg0) => {
    let width;
    ({ width, height } = arg0);
    size = { width, height, landscape: width > height, maxContentHeight: height };
    const result = sharedValue.set(size);
  }), items);
  const items1 = [sharedValue, sharedValue1, sharedValue2, sharedValue3];
  return <context.Provider value={sharedValue3.useMemo(() => ({ windowDimensions: sharedValue, questDockWrapperSpecs: sharedValue1, activeQuestDockMode: sharedValue2, minExpandedContentHeight: sharedValue3 }), items1)}>{arg0.children}</context.Provider>;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockGestureContext.tsx");

export const QuestDockGestureContext = context;
export const QuestDockGestureContextProvider = memoResult;
