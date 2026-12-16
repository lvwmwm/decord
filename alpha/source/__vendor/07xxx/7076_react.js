// Module ID: 7076
// Function ID: 7077
// Name: react
// Dependencies: [19, 7077]
// Exports: useBottomSheetModal

// Module 7076 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7077 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
