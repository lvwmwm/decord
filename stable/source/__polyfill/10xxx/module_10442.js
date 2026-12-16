// Module ID: 10442
// Function ID: 10443
// Dependencies: [19, 21, 10443, 10446, 10450, 10451, 10452]

// Module 10442
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10443 */;
import useCommonVariables from "useCommonVariables" /* 10446 */;
import react3 from "react" /* 10450 */;
import _mod10451 from "module_10451" /* 10451 */;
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
  const GlobalStateProvider = _mod10451.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
