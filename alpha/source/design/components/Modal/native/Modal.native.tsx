// Module ID: 12707
// Function ID: 12708
// Name: Modal
// Dependencies: [19, 21, 1637, 7051, 7537, 7535, 2]
// Exports: Modal

// Module 12707 (Modal)
import Fragment from "Fragment" /* 21 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import NavigatorHeader from "NavigatorHeader" /* 7051 */;
import Navigator2 from "Navigator" /* 7535 */;
import react2 from "react" /* 7537 */;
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
