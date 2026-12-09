// Module ID: 8864
// Function ID: 8865
// Name: StepNumber
// Dependencies: [8857, 19, 17, 21, 8861]
// Exports: StepNumber

// Module 8864 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 8861 */;
import module_8857 from "module_8857" /* 8857 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_8857(react2);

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
