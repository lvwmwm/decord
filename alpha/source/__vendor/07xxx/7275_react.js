// Module ID: 7275
// Function ID: 7276
// Name: react
// Dependencies: [19, 7103]
// Exports: useBottomSheetGestureHandlers

// Module 7275 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7103 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
