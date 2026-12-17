// Module ID: 14721
// Function ID: 14722
// Name: NativeRouter
// Dependencies: [19, 17, 21, 5358, 5355]

// Module 14721 (NativeRouter)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import _modDef5355 from "module_5355" /* 5355 */;
import MemoryRouter2 from "MemoryRouter" /* 5358 */;
import react from "react" /* 19 */;

class NativeRouter {
  constructor(arg0) {
    const MemoryRouter = MemoryRouter2.MemoryRouter;
    const merged = Object.assign(arg0);
    return <MemoryRouter />;
  }
}
const Alert = react_native.Alert;
const jsx = Fragment.jsx;
NativeRouter.defaultProps = {
  getUserConfirmation(arg0, arg1) {
    let closure_0 = arg1;
    const items = [, ];
    const obj = {
      text: "Cancel",
      onPress() {
        return closure_0(false);
      }
    };
    items[0] = obj;
    items[1] = {
      text: "OK",
      onPress() {
        return closure_0(true);
      }
    };
    Alert.alert("Confirm", arg0, items);
  }
};
let obj = { initialEntries: _modDef5355.array, initialIndex: _modDef5355.number, getUserConfirmation: _modDef5355.func, keyLength: _modDef5355.number, children: _modDef5355.node };
NativeRouter.propTypes = obj;

export default NativeRouter;
