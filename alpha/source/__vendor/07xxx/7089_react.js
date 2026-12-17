// Module ID: 7089
// Function ID: 7090
// Name: react
// Dependencies: [19, 7090]
// Exports: useBottomSheetInternal

// Module 7089 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7090 */;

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
