// Module ID: 7191
// Function ID: 7192
// Name: react
// Dependencies: [19]
// Exports: useInterceptingDetectorContext

// Module 7191 (react)
import react from "react" /* 19 */;

const use = react.use;
const context = react.createContext(null);

export const InterceptingDetectorMode = { DEFAULT: 0, [0]: "DEFAULT", ANIMATED: 1, [1]: "ANIMATED", REANIMATED: 2, [2]: "REANIMATED" };
export const InterceptingDetectorContext = context;
export function useInterceptingDetectorContext() {
  return use(context);
}
