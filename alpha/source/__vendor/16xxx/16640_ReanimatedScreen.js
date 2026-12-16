// Module ID: 16640
// Function ID: 16641
// Name: ReanimatedScreen
// Dependencies: [19, 21, 1660, 5776]

// Module 16640 (ReanimatedScreen)
import Fragment from "Fragment" /* 21 */;
import InnerScreen from "InnerScreen" /* 5776 */;
import react from "react" /* 19 */;
import module_1660 from "module_1660" /* 1660 */;

const jsx = Fragment.jsx;
let closure_1 = module_1660.createAnimatedComponent(InnerScreen.InnerScreen);
const forwardRefResult = react.forwardRef((arg0, ref) => {
  const merged = Object.assign(arg0);
  return <closure_1 ref={arg1} />;
});
forwardRefResult.displayName = "ReanimatedScreen";

export default forwardRefResult;
