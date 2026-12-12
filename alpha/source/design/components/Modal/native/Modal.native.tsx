// Module ID: 12161
// Function ID: 12162
// Name: Modal
// Dependencies: [19, 21, 1634, 6885, 7371, 7369, 2]
// Exports: Modal

// Module 12161 (Modal)
import Fragment from "Fragment" /* 21 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1634 */;
import NavigatorHeader from "NavigatorHeader" /* 6885 */;
import Navigator2 from "Navigator" /* 7369 */;
import react2 from "react" /* 7371 */;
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
