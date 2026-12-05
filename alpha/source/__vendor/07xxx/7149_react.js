// Module ID: 7149
// Function ID: 7150
// Name: react
// Dependencies: [19, 6977]
// Exports: useBottomSheetGestureHandlers

// Module 7149 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6977 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
