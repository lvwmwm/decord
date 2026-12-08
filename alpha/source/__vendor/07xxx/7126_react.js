// Module ID: 7126
// Function ID: 7127
// Name: react
// Dependencies: [19, 6954]
// Exports: useBottomSheetGestureHandlers

// Module 7126 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6954 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
