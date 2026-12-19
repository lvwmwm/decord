// Module ID: 7247
// Function ID: 7248
// Name: react
// Dependencies: [19, 7075]
// Exports: useBottomSheetGestureHandlers

// Module 7247 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7075 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
