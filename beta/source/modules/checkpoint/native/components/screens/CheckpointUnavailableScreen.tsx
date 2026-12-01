// Module ID: 12885
// Function ID: 12886
// Name: CheckpointUnavailableScreen
// Dependencies: [19, 17, 21, 5044, 575, 12860, 2]
// Exports: default

// Module 12885 (CheckpointUnavailableScreen)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import CheckpointScreenDefault from "CheckpointScreen" /* 12860 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5044 */;
import size from "module_2" /* 2 */;

let obj2;
const View = react_native.View;
const jsx = Fragment.jsx;
const obj = { container: obj2 };
obj2 = { flexGrow: 1, justifyContent: "center", gap: nativeDefault.space.PX_32, paddingBottom: nativeDefault.space.PX_64 };
let closure_4 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/checkpoint/native/components/screens/CheckpointUnavailableScreen.tsx");

export default function CheckpointUnavailableScreen(children) {
  children = children.children;
  ({ style: closure_4().container, children });
  CheckpointScreenDefault;
  return <tmp2>{null}</tmp2>;
};
