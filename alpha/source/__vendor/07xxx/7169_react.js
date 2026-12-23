// Module ID: 7169
// Function ID: 7170
// Name: react
// Dependencies: [19, 7170]
// Exports: useBottomSheetModal

// Module 7169 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7170 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
