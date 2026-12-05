// Module ID: 8863
// Function ID: 8864
// Name: StepNumber
// Dependencies: [8856, 19, 17, 21, 8860]
// Exports: StepNumber

// Module 8863 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 8860 */;
import module_8856 from "module_8856" /* 8856 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_8856(react2);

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
