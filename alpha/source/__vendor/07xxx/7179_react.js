// Module ID: 7179
// Function ID: 7180
// Name: react
// Dependencies: [19, 7007]
// Exports: useBottomSheetGestureHandlers

// Module 7179 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7007 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
