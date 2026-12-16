// Module ID: 7125
// Function ID: 7126
// Name: react
// Dependencies: [19, 6953]
// Exports: useBottomSheetGestureHandlers

// Module 7125 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6953 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
