// Module ID: 7312
// Function ID: 7313
// Name: BottomSheetSectionList
// Dependencies: [19, 17, 1661, 7305, 7082]

// Module 7312 (BottomSheetSectionList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 7082 */;
import module_1661 from "module_1661" /* 1661 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7305 */;

const memo = react.memo;
const SectionList = react_native.SectionList;
const animatedComponent = module_1661.createAnimatedComponent(SectionList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.SECTIONLIST, animatedComponent));
memoResult.displayName = "BottomSheetSectionList";

export default memoResult;
