// Module ID: 6975
// Function ID: 6976
// Name: react
// Dependencies: [19, 6976]
// Exports: useBottomSheetModal

// Module 6975 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6976 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
