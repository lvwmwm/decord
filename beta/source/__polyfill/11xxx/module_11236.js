// Module ID: 11236
// Function ID: 11237
// Dependencies: [19, 21, 11237, 11240, 11244, 11245, 11246]

// Module 11236
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 11237 */;
import useCommonVariables from "useCommonVariables" /* 11240 */;
import react3 from "react" /* 11244 */;
import _mod11245 from "module_11245" /* 11245 */;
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
  const GlobalStateProvider = _mod11245.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
