// Module ID: 9026
// Function ID: 9027
// Name: StepNumber
// Dependencies: [9019, 19, 17, 21, 9023]
// Exports: StepNumber

// Module 9026 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 9023 */;
import module_9019 from "module_9019" /* 9019 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_9019(react2);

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
