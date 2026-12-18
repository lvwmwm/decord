// Module ID: 7099
// Function ID: 7100
// Name: react
// Dependencies: [19, 7100]
// Exports: useBottomSheetInternal

// Module 7099 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7100 */;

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
