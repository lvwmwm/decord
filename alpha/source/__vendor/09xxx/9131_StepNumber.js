// Module ID: 9131
// Function ID: 9132
// Name: StepNumber
// Dependencies: [9124, 19, 17, 21, 9128]
// Exports: StepNumber

// Module 9131 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 9128 */;
import module_9124 from "module_9124" /* 9124 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_9124(react2);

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
