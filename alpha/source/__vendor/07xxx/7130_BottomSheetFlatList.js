// Module ID: 7130
// Function ID: 7131
// Name: BottomSheetFlatList
// Dependencies: [19, 17, 1657, 7122, 6899]

// Module 7130 (BottomSheetFlatList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6899 */;
import module_1657 from "module_1657" /* 1657 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7122 */;

const memo = react.memo;
const FlatList = react_native.FlatList;
const animatedComponent = module_1657.createAnimatedComponent(FlatList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.FLATLIST, animatedComponent));
memoResult.displayName = "BottomSheetFlatList";

export default memoResult;
