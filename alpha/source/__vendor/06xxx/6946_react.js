// Module ID: 6946
// Function ID: 6947
// Name: react
// Dependencies: [19, 6947]
// Exports: useBottomSheetInternal

// Module 6946 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6947 */;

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
