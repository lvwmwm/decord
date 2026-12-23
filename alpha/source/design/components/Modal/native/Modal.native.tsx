// Module ID: 12623
// Function ID: 12624
// Name: Modal
// Dependencies: [19, 21, 1637, 7050, 7536, 7534, 2]
// Exports: Modal

// Module 12623 (Modal)
import Fragment from "Fragment" /* 21 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import NavigatorHeader from "NavigatorHeader" /* 7050 */;
import Navigator2 from "Navigator" /* 7534 */;
import react2 from "react" /* 7536 */;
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
