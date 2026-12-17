// Module ID: 7087
// Function ID: 7088
// Name: react
// Dependencies: [19, 7088]
// Exports: useBottomSheet

// Module 7087 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7088 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
