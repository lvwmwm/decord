// Module ID: 1597
// Function ID: 1598
// Name: react
// Dependencies: [19, 1556]
// Exports: useCurrentRender

// Module 1597 (react)
import react2 from "react" /* 1556 */;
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
