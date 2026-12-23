// Module ID: 7167
// Function ID: 7168
// Name: react
// Dependencies: [19, 7168]
// Exports: useBottomSheetInternal

// Module 7167 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7168 */;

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
