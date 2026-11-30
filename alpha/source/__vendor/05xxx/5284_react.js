// Module ID: 5284
// Function ID: 5285
// Name: react
// Dependencies: [19, 5285]
// Exports: useBottomSheetInternal

// Module 5284 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 5285 */;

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
