// Module ID: 10440
// Function ID: 10441
// Dependencies: [19, 21, 10441, 10444, 10448, 10449, 10450]

// Module 10440
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10441 */;
import useCommonVariables from "useCommonVariables" /* 10444 */;
import react3 from "react" /* 10448 */;
import _mod10449 from "module_10449" /* 10449 */;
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
  const GlobalStateProvider = _mod10449.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
