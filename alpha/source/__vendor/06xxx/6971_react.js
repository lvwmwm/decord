// Module ID: 6971
// Function ID: 6972
// Name: react
// Dependencies: [19, 6972]
// Exports: useBottomSheetInternal

// Module 6971 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6972 */;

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
