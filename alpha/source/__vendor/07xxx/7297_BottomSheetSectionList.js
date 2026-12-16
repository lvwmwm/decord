// Module ID: 7297
// Function ID: 7298
// Name: BottomSheetSectionList
// Dependencies: [19, 17, 1660, 7290, 7067]

// Module 7297 (BottomSheetSectionList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 7067 */;
import module_1660 from "module_1660" /* 1660 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7290 */;

const memo = react.memo;
const SectionList = react_native.SectionList;
const animatedComponent = module_1660.createAnimatedComponent(SectionList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SECTIONLIST, animatedComponent));
memoResult.displayName = "BottomSheetSectionList";

export default memoResult;
