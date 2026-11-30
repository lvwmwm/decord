// Module ID: 5584
// Function ID: 5585
// Name: react
// Dependencies: [19, 5536]
// Exports: useMappingHelper

// Module 5584 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 5536 */;

const useCallback = react.useCallback;

export const useMappingHelper = () => {
  let items;
  const obj = react2;
  const recyclerViewContext = obj.useRecyclerViewContext();
  const obj2 = {
    getMappingKey: useCallback((arg0, arg1) => {
      let tmp = arg0;
      const tmp2 = recyclerViewContext;
      if (tmp2) {
        tmp = arg1;
      }
      return tmp;
    }, items)
  };
  items = [recyclerViewContext];
  return obj2;
};
