// Module ID: 8941
// Function ID: 8942
// Name: StepNumber
// Dependencies: [8934, 19, 17, 21, 8938]
// Exports: StepNumber

// Module 8941 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 8938 */;
import module_8934 from "module_8934" /* 8934 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_8934(react2);

export function StepNumber(arg0) {
  let i;
  let index;
  let style;
  ({ i, index, style } = arg0);
  const jsx = Fragment.jsx;
  const View = react_native.View;
  ({ testID: "" + index + "th-step", style, children: i });
  return <View style={styles.styles.stepNumber}>{null}</View>;
}
