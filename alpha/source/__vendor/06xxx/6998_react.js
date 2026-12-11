// Module ID: 6998
// Function ID: 6999
// Name: react
// Dependencies: [19, 6999]
// Exports: useBottomSheetInternal

// Module 6998 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6999 */;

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
