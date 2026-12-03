// Module ID: 7131
// Function ID: 7132
// Name: BottomSheetScrollView
// Dependencies: [19, 17, 1657, 7122, 6899]

// Module 7131 (BottomSheetScrollView)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6899 */;
import module_1657 from "module_1657" /* 1657 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7122 */;

const memo = react.memo;
const ScrollView = react_native.ScrollView;
const animatedComponent = module_1657.createAnimatedComponent(ScrollView);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SCROLLVIEW, animatedComponent));
memoResult.displayName = "BottomSheetScrollView";

export default memoResult;
