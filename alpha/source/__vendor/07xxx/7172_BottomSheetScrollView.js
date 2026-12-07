// Module ID: 7172
// Function ID: 7173
// Name: BottomSheetScrollView
// Dependencies: [19, 17, 1658, 7163, 6940]

// Module 7172 (BottomSheetScrollView)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6940 */;
import module_1658 from "module_1658" /* 1658 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7163 */;

const memo = react.memo;
const ScrollView = react_native.ScrollView;
const animatedComponent = module_1658.createAnimatedComponent(ScrollView);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SCROLLVIEW, animatedComponent));
memoResult.displayName = "BottomSheetScrollView";

export default memoResult;
