// Module ID: 7346
// Function ID: 7347
// Name: react
// Dependencies: [19, 7174]
// Exports: useBottomSheetGestureHandlers

// Module 7346 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7174 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
