// Module ID: 11237
// Function ID: 11238
// Dependencies: [19, 21, 11238, 11241, 11245, 11246, 11247]

// Module 11237
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 11238 */;
import useCommonVariables from "useCommonVariables" /* 11241 */;
import react3 from "react" /* 11245 */;
import _mod11246 from "module_11246" /* 11246 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;

export default react.forwardRef((defaultIndex, ref) => {
  const obj = react2;
  const initProps = obj.useInitProps(defaultIndex);
  const dataLength = initProps.dataLength;
  const obj2 = useCommonVariables;
  const commonVariables = obj2.useCommonVariables(initProps);
  const obj3 = { dataLength };
  const usePropsErrorBoundary = react3.usePropsErrorBoundary;
  react3;
  const merged = Object.assign(initProps);
  const propsErrorBoundary = usePropsErrorBoundary(obj3);
  const GlobalStateProvider = _mod11246.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
