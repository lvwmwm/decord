// Module ID: 9127
// Function ID: 9128
// Name: StepNumber
// Dependencies: [9120, 19, 17, 21, 9124]
// Exports: StepNumber

// Module 9127 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 9124 */;
import module_9120 from "module_9120" /* 9120 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_9120(react2);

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
