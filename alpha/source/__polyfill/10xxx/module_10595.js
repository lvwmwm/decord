// Module ID: 10595
// Function ID: 10596
// Dependencies: [19, 21, 10596, 10599, 10603, 10604, 10605]

// Module 10595
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10596 */;
import useCommonVariables from "useCommonVariables" /* 10599 */;
import react3 from "react" /* 10603 */;
import _mod10604 from "module_10604" /* 10604 */;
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
  const GlobalStateProvider = _mod10604.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
