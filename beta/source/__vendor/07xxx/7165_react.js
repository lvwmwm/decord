// Module ID: 7165
// Function ID: 7166
// Name: react
// Dependencies: [19, 7166]
// Exports: useBottomSheet

// Module 7165 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7166 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
