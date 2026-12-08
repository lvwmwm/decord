// Module ID: 10450
// Function ID: 10451
// Dependencies: [19, 21, 10451, 10454, 10458, 10459, 10460]

// Module 10450
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10451 */;
import useCommonVariables from "useCommonVariables" /* 10454 */;
import react3 from "react" /* 10458 */;
import _mod10459 from "module_10459" /* 10459 */;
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
  const GlobalStateProvider = _mod10459.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
