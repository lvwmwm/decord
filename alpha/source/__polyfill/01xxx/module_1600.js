// Module ID: 1600
// Function ID: 1601
// Dependencies: [32, 19, 1515, 1549, 1546, 1601, 1528]
// Exports: usePreventRemove

// Module 1600
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;

const require = globalThis.__r;
let _require, importDefault, navigation;


export function usePreventRemove(hasUnsavedChanges, callback2) {
  let key;
  _require = hasUnsavedChanges;
  importDefault = callback2;
  const first = navigation(key.useState(() => {
    const obj = hasUnsavedChanges(first[2]);
    return obj.nanoid();
  }), 1)[0];
  let obj = require("module_1549");
  navigation = obj.useNavigation();
  const obj2 = require("react");
  key = obj2.useRoute().key;
  const obj3 = require("react");
  const preventRemoveContext = obj3.usePreventRemoveContext();
  const setPreventRemove = preventRemoveContext.setPreventRemove;
  const notifyPreventRemove = preventRemoveContext.notifyPreventRemove;
  const items = [setPreventRemove, first, key, hasUnsavedChanges];
  const insertionEffect = key.useInsertionEffect(() => {
    setPreventRemove(first, key, hasUnsavedChanges);
    return () => {
      setPreventRemove(first, key, false);
    };
  }, items);
  const items1 = [first, key, hasUnsavedChanges, notifyPreventRemove];
  const effect = key.useEffect(() => {
    notifyPreventRemove();
    return () => {
      notifyPreventRemove();
    };
  }, items1);
  const tmp6 = require("useLatestCallback")((preventDefault) => {
    const tmp = hasUnsavedChanges;
    if (tmp) {
      preventDefault.preventDefault();
      const obj = { data: preventDefault.data };
      callback2(obj);
    }
  });
  let closure_7 = tmp6;
  const items2 = [navigation, tmp6];
  const effect1 = key.useEffect(() => {
    let addListenerResult;
    const obj = navigation;
    if (navigation != null) {
      addListenerResult = obj.addListener("beforeRemove", closure_7);
    }
    return addListenerResult;
  }, items2);
}
