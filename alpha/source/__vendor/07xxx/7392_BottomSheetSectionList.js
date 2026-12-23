// Module ID: 7392
// Function ID: 7393
// Name: BottomSheetSectionList
// Dependencies: [19, 17, 1662, 7385, 7162]

// Module 7392 (BottomSheetSectionList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 7162 */;
import module_1662 from "module_1662" /* 1662 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7385 */;

const memo = react.memo;
const SectionList = react_native.SectionList;
const animatedComponent = module_1662.createAnimatedComponent(SectionList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SECTIONLIST, animatedComponent));
memoResult.displayName = "BottomSheetSectionList";

export default memoResult;
