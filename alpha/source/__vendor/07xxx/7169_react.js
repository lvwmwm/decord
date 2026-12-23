// Module ID: 7169
// Function ID: 7170
// Name: react
// Dependencies: [19, 7170]
// Exports: useBottomSheetInternal

// Module 7169 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7170 */;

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
