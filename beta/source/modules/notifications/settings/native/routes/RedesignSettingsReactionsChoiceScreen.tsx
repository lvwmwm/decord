// Module ID: 17711
// Function ID: 17712
// Name: RedesignSettingsReactionsChoiceScreen
// Dependencies: [19, 21, 1502, 1112, 3227, 12029, 17698, 17704, 2]

// Module 17711 (RedesignSettingsReactionsChoiceScreen)
import Fragment from "Fragment" /* 21 */;
import _modDef3227 from "module_3227" /* 3227 */;
import EffectiveNotifSettingsLayoutDefault from "EffectiveNotifSettingsLayout" /* 17704 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let importDefault;

const jsx = Fragment.jsx;
const memoResult = react.memo(function RedesignSettingsReactionsChoiceScreen() {
  let stackNavigation;
  let obj = stackNavigation(1502);
  stackNavigation = obj.useStackNavigation();
  const intl = stackNavigation(1112).intl;
  const stringResult = intl.string(_modDef3227.XIPvOz);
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
