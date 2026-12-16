// Module ID: 7298
// Function ID: 7299
// Name: BottomSheetFlatList
// Dependencies: [19, 17, 1660, 7290, 7067]

// Module 7298 (BottomSheetFlatList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 7067 */;
import module_1660 from "module_1660" /* 1660 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7290 */;

const memo = react.memo;
const FlatList = react_native.FlatList;
const animatedComponent = module_1660.createAnimatedComponent(FlatList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.FLATLIST, animatedComponent));
memoResult.displayName = "BottomSheetFlatList";

export default memoResult;
