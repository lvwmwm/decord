// Module ID: 5286
// Function ID: 5287
// Name: react
// Dependencies: [19, 5287]
// Exports: useBottomSheetModal

// Module 5286 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 5287 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
