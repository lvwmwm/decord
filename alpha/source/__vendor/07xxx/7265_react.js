// Module ID: 7265
// Function ID: 7266
// Name: react
// Dependencies: [19, 7093]
// Exports: useBottomSheetGestureHandlers

// Module 7265 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7093 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
