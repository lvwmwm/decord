// Module ID: 7343
// Function ID: 7344
// Name: react
// Dependencies: [19, 7171]
// Exports: useBottomSheetGestureHandlers

// Module 7343 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7171 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
