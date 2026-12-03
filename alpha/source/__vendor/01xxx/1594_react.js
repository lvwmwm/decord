// Module ID: 1594
// Function ID: 1595
// Name: react
// Dependencies: [19, 1553]
// Exports: useCurrentRender

// Module 1594 (react)
import react2 from "react" /* 1553 */;
import react from "react" /* 19 */;


export function useCurrentRender(descriptors) {
  let state;
  ({ state, navigation } = descriptors);
  descriptors = descriptors.descriptors;
  const context = react.useContext(react2.CurrentRenderContext);
  const tmp2 = context && navigation.isFocused();
  if (tmp2) {
    context.options = descriptors[state.routes[state.index].key].options;
  }
}
