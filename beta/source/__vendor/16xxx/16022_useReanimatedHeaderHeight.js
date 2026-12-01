// Module ID: 16022
// Function ID: 16023
// Name: useReanimatedHeaderHeight
// Dependencies: [19, 16018]
// Exports: default

// Module 16022 (useReanimatedHeaderHeight)
import reactDefault from "react" /* 16018 */;
import react from "react" /* 19 */;


export default function useReanimatedHeaderHeight() {
  const context = react.useContext(reactDefault);
  if (undefined === context) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Couldn't find the header height using Reanimated. Are you inside a screen in a navigator with a header and your NavigationContainer is wrapped in ReanimatedScreenProvider?");
    throw error;
  } else {
    return context;
  }
};
