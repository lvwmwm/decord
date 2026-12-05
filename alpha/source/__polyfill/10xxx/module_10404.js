// Module ID: 10404
// Function ID: 10405
// Dependencies: [19, 21, 10405, 10408, 10412, 10413, 10414]

// Module 10404
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10405 */;
import useCommonVariables from "useCommonVariables" /* 10408 */;
import react3 from "react" /* 10412 */;
import _mod10413 from "module_10413" /* 10413 */;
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
  const GlobalStateProvider = _mod10413.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
