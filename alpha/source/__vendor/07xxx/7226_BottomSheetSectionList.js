// Module ID: 7226
// Function ID: 7227
// Name: BottomSheetSectionList
// Dependencies: [19, 17, 1659, 7219, 6996]

// Module 7226 (BottomSheetSectionList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6996 */;
import module_1659 from "module_1659" /* 1659 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7219 */;

const memo = react.memo;
const SectionList = react_native.SectionList;
const animatedComponent = module_1659.createAnimatedComponent(SectionList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SECTIONLIST, animatedComponent));
memoResult.displayName = "BottomSheetSectionList";

export default memoResult;
