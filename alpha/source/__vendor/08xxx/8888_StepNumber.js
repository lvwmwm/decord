// Module ID: 8888
// Function ID: 8889
// Name: StepNumber
// Dependencies: [8881, 19, 17, 21, 8885]
// Exports: StepNumber

// Module 8888 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 8885 */;
import module_8881 from "module_8881" /* 8881 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_8881(react2);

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
