// Module ID: 7188
// Function ID: 7189
// Name: BottomSheetFlatList
// Dependencies: [19, 17, 1659, 7180, 6957]

// Module 7188 (BottomSheetFlatList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6957 */;
import module_1659 from "module_1659" /* 1659 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7180 */;

const memo = react.memo;
const FlatList = react_native.FlatList;
const animatedComponent = module_1659.createAnimatedComponent(FlatList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.FLATLIST, animatedComponent));
memoResult.displayName = "BottomSheetFlatList";

export default memoResult;
