// Module ID: 7229
// Function ID: 7230
// Name: BottomSheetScrollView
// Dependencies: [19, 17, 1659, 7220, 6997]

// Module 7229 (BottomSheetScrollView)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6997 */;
import module_1659 from "module_1659" /* 1659 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7220 */;

const memo = react.memo;
const ScrollView = react_native.ScrollView;
const animatedComponent = module_1659.createAnimatedComponent(ScrollView);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SCROLLVIEW, animatedComponent));
memoResult.displayName = "BottomSheetScrollView";

export default memoResult;
