// Module ID: 11686
// Function ID: 11687
// Name: Modal
// Dependencies: [19, 21, 1630, 7249, 7415, 7413, 2]
// Exports: Modal

// Module 11686 (Modal)
import Fragment from "Fragment" /* 21 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1630 */;
import NavigatorHeader from "NavigatorHeader" /* 7249 */;
import Navigator2 from "Navigator" /* 7413 */;
import react2 from "react" /* 7415 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("design/components/Modal/native/Modal.native.tsx");

export function Modal(arg0) {
  const tmp = useSafeAreaInsetsDefault();
  const obj = NavigatorHeader;
  const navigatorHeaderSize = obj.useNavigatorHeaderSize();
  const Provider = react2.NavigatorBackgroundContext.Provider;
  const Navigator = Navigator2.Navigator;
  const merged = Object.assign(arg0);
  return <Provider value="modal">{null}</Provider>;
}
