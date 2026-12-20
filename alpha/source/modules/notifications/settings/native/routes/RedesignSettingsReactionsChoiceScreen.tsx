// Module ID: 18534
// Function ID: 18535
// Name: RedesignSettingsReactionsChoiceScreen
// Dependencies: [19, 21, 1508, 1114, 3330, 12148, 18521, 18527, 2]

// Module 18534 (RedesignSettingsReactionsChoiceScreen)
import Fragment from "Fragment" /* 21 */;
import _modDef3330 from "module_3330" /* 3330 */;
import EffectiveNotifSettingsLayoutDefault from "EffectiveNotifSettingsLayout" /* 18527 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let importDefault;

const jsx = Fragment.jsx;
const memoResult = react.memo(function RedesignSettingsReactionsChoiceScreen() {
  let stackNavigation;
  let obj = stackNavigation(1508);
  stackNavigation = obj.useStackNavigation();
  const intl = stackNavigation(1114).intl;
  const stringResult = intl.string(_modDef3330.XIPvOz);
  importDefault = stringResult;
  let items = [stackNavigation, stringResult];
  const layoutEffect = react.useLayoutEffect(() => {
    const obj = { title: importDefault };
    stackNavigation.setOptions(obj);
  }, items);
  const node = react.useMemo(() => {
    let items;
    const obj = { sections: items };
    const createList = stackNavigation(dependencyMap[5]).createList;
    stackNavigation(dependencyMap[5]);
    items = [];
    const obj2 = stackNavigation(dependencyMap[6]);
    items[0] = obj2.buildReactionsChoiceSettingsSection();
    return createList(obj);
  }, []);
  return jsx(EffectiveNotifSettingsLayoutDefault, { node });
});
const result = size.fileFinishedImporting("modules/notifications/settings/native/routes/RedesignSettingsReactionsChoiceScreen.tsx");

export default memoResult;
