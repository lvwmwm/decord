// Module ID: 5339
// Function ID: 5340
// Name: react
// Dependencies: [19, 5340]
// Exports: useBottomSheet

// Module 5339 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 5340 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
