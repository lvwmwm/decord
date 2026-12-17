// Module ID: 10605
// Function ID: 10606
// Dependencies: [19, 21, 10606, 10609, 10613, 10614, 10615]

// Module 10605
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10606 */;
import useCommonVariables from "useCommonVariables" /* 10609 */;
import react3 from "react" /* 10613 */;
import _mod10614 from "module_10614" /* 10614 */;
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
  const GlobalStateProvider = _mod10614.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
