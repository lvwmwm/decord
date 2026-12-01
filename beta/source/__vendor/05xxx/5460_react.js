// Module ID: 5460
// Function ID: 5461
// Name: react
// Dependencies: [19, 5288]
// Exports: useBottomSheetGestureHandlers

// Module 5460 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 5288 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
