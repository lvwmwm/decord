// Module ID: 7122
// Function ID: 7123
// Name: react
// Dependencies: [19, 6950]
// Exports: useBottomSheetGestureHandlers

// Module 7122 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6950 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
