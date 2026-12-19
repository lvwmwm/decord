// Module ID: 10596
// Function ID: 10597
// Dependencies: [19, 21, 10597, 10600, 10604, 10605, 10606]

// Module 10596
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10597 */;
import useCommonVariables from "useCommonVariables" /* 10600 */;
import react3 from "react" /* 10604 */;
import _mod10605 from "module_10605" /* 10605 */;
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
  const GlobalStateProvider = _mod10605.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
