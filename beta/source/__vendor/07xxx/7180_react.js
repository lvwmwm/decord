// Module ID: 7180
// Function ID: 7181
// Name: react
// Dependencies: [19, 7008]
// Exports: useBottomSheetGestureHandlers

// Module 7180 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7008 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
