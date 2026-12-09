// Module ID: 7140
// Function ID: 7141
// Name: react
// Dependencies: [19, 6968]
// Exports: useBottomSheetGestureHandlers

// Module 7140 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6968 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
