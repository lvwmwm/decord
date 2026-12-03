// Module ID: 7129
// Function ID: 7130
// Name: BottomSheetSectionList
// Dependencies: [19, 17, 1657, 7122, 6899]

// Module 7129 (BottomSheetSectionList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6899 */;
import module_1657 from "module_1657" /* 1657 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7122 */;

const memo = react.memo;
const SectionList = react_native.SectionList;
const animatedComponent = module_1657.createAnimatedComponent(SectionList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SECTIONLIST, animatedComponent));
memoResult.displayName = "BottomSheetSectionList";

export default memoResult;
