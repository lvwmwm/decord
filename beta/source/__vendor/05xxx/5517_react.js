// Module ID: 5517
// Function ID: 5518
// Name: react
// Dependencies: [19, 5345]
// Exports: useBottomSheetGestureHandlers

// Module 5517 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 5345 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
