// Module ID: 6973
// Function ID: 6974
// Name: react
// Dependencies: [19, 6974]
// Exports: useBottomSheetInternal

// Module 6973 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6974 */;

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
