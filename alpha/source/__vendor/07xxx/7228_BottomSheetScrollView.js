// Module ID: 7228
// Function ID: 7229
// Name: BottomSheetScrollView
// Dependencies: [19, 17, 1659, 7219, 6996]

// Module 7228 (BottomSheetScrollView)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6996 */;
import module_1659 from "module_1659" /* 1659 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7219 */;

const memo = react.memo;
const ScrollView = react_native.ScrollView;
const animatedComponent = module_1659.createAnimatedComponent(ScrollView);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SCROLLVIEW, animatedComponent));
memoResult.displayName = "BottomSheetScrollView";

export default memoResult;
