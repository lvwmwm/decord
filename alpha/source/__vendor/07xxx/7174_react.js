// Module ID: 7174
// Function ID: 7175
// Name: react
// Dependencies: [19, 7002]
// Exports: useBottomSheetGestureHandlers

// Module 7174 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7002 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
