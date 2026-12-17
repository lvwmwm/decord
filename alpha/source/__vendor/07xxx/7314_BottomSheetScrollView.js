// Module ID: 7314
// Function ID: 7315
// Name: BottomSheetScrollView
// Dependencies: [19, 17, 1661, 7305, 7082]

// Module 7314 (BottomSheetScrollView)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 7082 */;
import module_1661 from "module_1661" /* 1661 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7305 */;

const memo = react.memo;
const ScrollView = react_native.ScrollView;
const animatedComponent = module_1661.createAnimatedComponent(ScrollView);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SCROLLVIEW, animatedComponent));
memoResult.displayName = "BottomSheetScrollView";

export default memoResult;
