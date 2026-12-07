// Module ID: 6947
// Function ID: 6948
// Name: react
// Dependencies: [19, 6948]
// Exports: useBottomSheetInternal

// Module 6947 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6948 */;

const useContext = react.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(react2.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}
