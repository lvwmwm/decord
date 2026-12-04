// Module ID: 7147
// Function ID: 7148
// Name: react
// Dependencies: [19, 6975]
// Exports: useBottomSheetGestureHandlers

// Module 7147 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6975 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
