// Module ID: 7091
// Function ID: 7092
// Name: react
// Dependencies: [19, 7092]
// Exports: useBottomSheetModal

// Module 7091 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7092 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
