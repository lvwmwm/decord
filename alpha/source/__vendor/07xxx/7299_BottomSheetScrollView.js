// Module ID: 7299
// Function ID: 7300
// Name: BottomSheetScrollView
// Dependencies: [19, 17, 1660, 7290, 7067]

// Module 7299 (BottomSheetScrollView)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 7067 */;
import module_1660 from "module_1660" /* 1660 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7290 */;

const memo = react.memo;
const ScrollView = react_native.ScrollView;
const animatedComponent = module_1660.createAnimatedComponent(ScrollView);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SCROLLVIEW, animatedComponent));
memoResult.displayName = "BottomSheetScrollView";

export default memoResult;
