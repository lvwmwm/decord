// Module ID: 1598
// Function ID: 1599
// Name: react
// Dependencies: [19, 1557]
// Exports: useCurrentRender

// Module 1598 (react)
import react2 from "react" /* 1557 */;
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
