// Module ID: 19754
// Function ID: 19755
// Name: ConjureHeaderIconButton
// Dependencies: [19, 17, 21, 5299, 6933, 2]
// Exports: default

// Module 19754 (ConjureHeaderIconButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import Pressables from "Pressables" /* 6933 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const View = react_native.View;
const jsx = Fragment.jsx;
let closure_4 = createStyles.createStyles({ button: { width: 40, height: 40, alignItems: "center", justifyContent: "center" }, icon: { width: 24, height: 24 } });
const androidRippleConfig = { borderless: true, radius: 20 };
const result = size.fileFinishedImporting("modules/conjure/shared/native/ConjureHeaderIconButton.tsx");

export default function ConjureHeaderIconButton(arg0) {
  let IconComponent;
  let accessibilityLabel;
  let onPress;
  ({ IconComponent, onPress, accessibilityLabel } = arg0);
  const tmp = closure_4();
  const PressableOpacity = Pressables.PressableOpacity;
  return <PressableOpacity accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress} activeOpacity={0.6} androidRippleConfig={androidRippleConfig} style={tmp.button}>{null}</PressableOpacity>;
};
