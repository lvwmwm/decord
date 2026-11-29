// Module ID: 11179
// Function ID: 11180
// Dependencies: [19, 21, 11180, 11183, 11187, 11188, 11189]

// Module 11179
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 11180 */;
import useCommonVariables from "useCommonVariables" /* 11183 */;
import react3 from "react" /* 11187 */;
import _mod11188 from "module_11188" /* 11188 */;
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
  const GlobalStateProvider = _mod11188.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
