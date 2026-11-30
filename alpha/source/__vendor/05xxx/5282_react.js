// Module ID: 5282
// Function ID: 5283
// Name: react
// Dependencies: [19, 5283]
// Exports: useBottomSheet

// Module 5282 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 5283 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
