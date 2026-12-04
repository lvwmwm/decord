// Module ID: 7194
// Function ID: 7195
// Name: BottomSheetSectionList
// Dependencies: [19, 17, 1658, 7187, 6964]

// Module 7194 (BottomSheetSectionList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6964 */;
import module_1658 from "module_1658" /* 1658 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7187 */;

const memo = react.memo;
const SectionList = react_native.SectionList;
const animatedComponent = module_1658.createAnimatedComponent(SectionList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SECTIONLIST, animatedComponent));
memoResult.displayName = "BottomSheetSectionList";

export default memoResult;
