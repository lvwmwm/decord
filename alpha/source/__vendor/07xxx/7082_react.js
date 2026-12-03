// Module ID: 7082
// Function ID: 7083
// Name: react
// Dependencies: [19, 6910]
// Exports: useBottomSheetGestureHandlers

// Module 7082 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6910 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
