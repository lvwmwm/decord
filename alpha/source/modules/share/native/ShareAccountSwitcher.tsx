// Module ID: 15378
// Function ID: 15379
// Name: ShareAccountSwitcher
// Dependencies: [19, 17, 13422, 502, 15319, 13423, 21, 5244, 575, 15371, 504, 5671, 15374, 1113, 13426, 7709, 7652, 15379, 2]
// Exports: default

// Module 15378 (ShareAccountSwitcher)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import MultiAccountStore from "MultiAccountStore" /* 13422 */;
import Constants from "Constants" /* 13423 */;
import MultiAccountActionCreators from "MultiAccountActionCreators" /* 13426 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15319 */;
import ShareUtils from "ShareUtils" /* 15374 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let obj2;
const View = react_native.View;
const MultiAccountTokenStatus = MultiAccountStore.MultiAccountTokenStatus;
let closure_7 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
let closure_8 = Constants.MultiAccountSwitchLocation;
const jsx = Fragment.jsx;
let obj = { list: obj2 };
obj2 = { paddingBottom: nativeDefault.space.PX_8 };
let closure_10 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/share/native/ShareAccountSwitcher.tsx");

export default function ShareAccountSwitcher() {
  let constants;
  let id;
  let intl;
  let stateFromStores;
  let tmp = closure_10();
  let obj = stateFromStores(15371);
  const multiAccountUsers = obj.useMultiAccountUsers().multiAccountUsers;
  let obj2 = stateFromStores(504);
  const items = [AuthenticationStore];
  stateFromStores = obj2.useStateFromStores(items, () => id.getId());
  const items1 = [stateFromStores];
  let closure_1 = react.useCallback((id) => {
    if (id.id !== stateFromStores) {
      if (id.tokenStatus === MultiAccountTokenStatus.INVALID) {
        const obj3 = ActionSheetActionCreatorsDefault;
        obj3.hideActionSheet(closure_7);
        const showInformationToast = ShareUtils.showInformationToast;
        ShareUtils;
        const intl = intl2.intl;
        showInformationToast(intl.string(intl2.t.pqvKWA));
      } else {
        const obj = ActionSheetActionCreatorsDefault;
        obj.hideActionSheet(closure_7);
        const obj2 = MultiAccountActionCreators;
        obj2.switchAccount(id.id, false, constants.SHARE_EXTENSION);
      }
    }
  }, items1);
  const ActionSheet = stateFromStores(7709).ActionSheet;
  ({ title: intl.string(stateFromStores(1113).t.WbFpq4) });
  const BottomSheetTitleHeader = stateFromStores(7652).BottomSheetTitleHeader;
  intl = stateFromStores(1113).intl;
  ({
    style: tmp.list,
    children: multiAccountUsers.map((user) => {
      let fn;
      let closure_0 = user;
      const obj = { user, onPressUser: fn, showActiveAccountLabel: true };
      fn = null;
      const tmp = jsx;
      const tmp2 = closure_1(dependencyMap[17]);
      if (user.id !== closure_0) {
        fn = () => closure_1(user);
      }
      return tmp(tmp2, obj, user.id);
    })
  });
  return <ActionSheet startExpanded header={null}>{null}</ActionSheet>;
};
