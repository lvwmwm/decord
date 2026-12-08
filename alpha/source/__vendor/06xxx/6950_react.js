// Module ID: 6950
// Function ID: 6951
// Name: react
// Dependencies: [19, 6951]
// Exports: useBottomSheetInternal

// Module 6950 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6951 */;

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
