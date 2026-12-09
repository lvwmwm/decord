// Module ID: 6949
// Function ID: 6950
// Name: react
// Dependencies: [19, 6950]
// Exports: useBottomSheetInternal

// Module 6949 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6950 */;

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
