// Module ID: 10713
// Function ID: 10714
// Dependencies: [19, 21, 10714, 10717, 10721, 10722, 10723]

// Module 10713
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10714 */;
import useCommonVariables from "useCommonVariables" /* 10717 */;
import react3 from "react" /* 10721 */;
import _mod10722 from "module_10722" /* 10722 */;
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
  const GlobalStateProvider = _mod10722.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
