// Module ID: 7198
// Function ID: 7199
// Name: BottomSheetScrollView
// Dependencies: [19, 17, 1658, 7189, 6966]

// Module 7198 (BottomSheetScrollView)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6966 */;
import module_1658 from "module_1658" /* 1658 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7189 */;

const memo = react.memo;
const ScrollView = react_native.ScrollView;
const animatedComponent = module_1658.createAnimatedComponent(ScrollView);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SCROLLVIEW, animatedComponent));
memoResult.displayName = "BottomSheetScrollView";

export default memoResult;
