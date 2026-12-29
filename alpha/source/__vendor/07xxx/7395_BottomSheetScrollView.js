// Module ID: 7395
// Function ID: 7396
// Name: BottomSheetScrollView
// Dependencies: [19, 17, 1662, 7386, 7163]

// Module 7395 (BottomSheetScrollView)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 7163 */;
import module_1662 from "module_1662" /* 1662 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7386 */;

const memo = react.memo;
const ScrollView = react_native.ScrollView;
const animatedComponent = module_1662.createAnimatedComponent(ScrollView);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SCROLLVIEW, animatedComponent));
memoResult.displayName = "BottomSheetScrollView";

export default memoResult;
