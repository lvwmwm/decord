// Module ID: 7345
// Function ID: 7346
// Name: react
// Dependencies: [19, 7173]
// Exports: useBottomSheetGestureHandlers

// Module 7345 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7173 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
