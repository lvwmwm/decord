// Module ID: 12335
// Function ID: 12336
// Name: Modal
// Dependencies: [19, 21, 1636, 6980, 7466, 7464, 2]
// Exports: Modal

// Module 12335 (Modal)
import Fragment from "Fragment" /* 21 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1636 */;
import NavigatorHeader from "NavigatorHeader" /* 6980 */;
import Navigator2 from "Navigator" /* 7464 */;
import react2 from "react" /* 7466 */;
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
