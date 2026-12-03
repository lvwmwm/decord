// Module ID: 16221
// Function ID: 16222
// Name: ReanimatedScreen
// Dependencies: [19, 21, 1657, 5617]

// Module 16221 (ReanimatedScreen)
import Fragment from "Fragment" /* 21 */;
import InnerScreen from "InnerScreen" /* 5617 */;
import react from "react" /* 19 */;
import module_1657 from "module_1657" /* 1657 */;

const jsx = Fragment.jsx;
let closure_1 = module_1657.createAnimatedComponent(InnerScreen.InnerScreen);
const forwardRefResult = react.forwardRef((arg0, ref) => {
  const merged = Object.assign(arg0);
  return <closure_1 ref={arg1} />;
});
forwardRefResult.displayName = "ReanimatedScreen";

export default forwardRefResult;
