// Module ID: 18066
// Function ID: 18067
// Name: RedesignSettingsReactionsChoiceScreen
// Dependencies: [19, 21, 1505, 1113, 3270, 11776, 18053, 18059, 2]

// Module 18066 (RedesignSettingsReactionsChoiceScreen)
import Fragment from "Fragment" /* 21 */;
import _modDef3270 from "module_3270" /* 3270 */;
import EffectiveNotifSettingsLayoutDefault from "EffectiveNotifSettingsLayout" /* 18059 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let importDefault;

const jsx = Fragment.jsx;
const memoResult = react.memo(function RedesignSettingsReactionsChoiceScreen() {
  let stackNavigation;
  let obj = stackNavigation(1505);
  stackNavigation = obj.useStackNavigation();
  const intl = stackNavigation(1113).intl;
  const stringResult = intl.string(_modDef3270.XIPvOz);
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
