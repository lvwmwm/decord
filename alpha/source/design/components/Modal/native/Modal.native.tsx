// Module ID: 12132
// Function ID: 12133
// Name: Modal
// Dependencies: [19, 21, 1634, 6879, 7365, 7363, 2]
// Exports: Modal

// Module 12132 (Modal)
import Fragment from "Fragment" /* 21 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1634 */;
import NavigatorHeader from "NavigatorHeader" /* 6879 */;
import Navigator2 from "Navigator" /* 7363 */;
import react2 from "react" /* 7365 */;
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
