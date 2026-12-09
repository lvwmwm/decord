// Module ID: 12089
// Function ID: 12090
// Name: Modal
// Dependencies: [19, 21, 1634, 6845, 7331, 7329, 2]
// Exports: Modal

// Module 12089 (Modal)
import Fragment from "Fragment" /* 21 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1634 */;
import NavigatorHeader from "NavigatorHeader" /* 6845 */;
import Navigator2 from "Navigator" /* 7329 */;
import react2 from "react" /* 7331 */;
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
