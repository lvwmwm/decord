// Module ID: 20296
// Function ID: 20297
// Name: InviteActivityButton
// Dependencies: [19, 7873, 7872, 21, 5736, 20297, 2127, 504, 12567, 5841, 11176, 1114, 2]

// Module 20296 (InviteActivityButton)
import Fragment from "Fragment" /* 21 */;
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import getCurrentUserPresenceActivityDefault from "getCurrentUserPresenceActivity" /* 12567 */;
import react from "react" /* 19 */;
import LocalActivityStore from "LocalActivityStore" /* 7873 */;
import SelfPresenceStore from "SelfPresenceStore" /* 7872 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const memoResult = react.memo(function InviteActivityButton(applicationId) {
  applicationId = applicationId.applicationId;
  const tmp = applicationId;
  let tmp2 = dependencyMap;
  let obj = applicationId(504);
  const items = [LocalActivityStore, SelfPresenceStore];
  const items1 = [applicationId];
  const stateFromStores = obj.useStateFromStores(items, () => getCurrentUserPresenceActivityDefault(LocalActivityStore, SelfPresenceStore, applicationId), items1);
  let tmp4 = null;
  if (null != stateFromStores) {
    const Button = tmp(5841).Button;
    const intl = tmp(1114).intl;
    const intl2 = tmp(1114).intl;
    tmp4 = <Button onPress={function onPress() {
      const openLazy = ActionSheetActionCreatorsDefault.openLazy;
      ActionSheetActionCreatorsDefault;
      const obj = { activity: stateFromStores };
      const tmp2 = asyncRequire(20297, dependencyMap.paths);
      openLazy(tmp2, "ActivityInviteSheet-" + stateFromStores.session_id, obj);
    }} icon={stateFromStores(11176)} text={intl.string(tmp(1114).t["OzOM/q"])} accessibilityLabel={intl2.string(tmp(1114).t["OzOM/q"])} variant="secondary-overlay" size="sm" shrink maxFontSizeMultiplier={1} />;
  }
  return tmp4;
});
const result = size.fileFinishedImporting("modules/activities/panel/native/InviteActivityButton.tsx");

export default memoResult;
