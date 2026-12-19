// Module ID: 14130
// Function ID: 14131
// Name: useAutocompleter
// Dependencies: [32, 19, 6786, 9107, 2]
// Exports: default

// Module 14130 (useAutocompleter)
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let _slicedToArray = _slicedToArray_mod;
const result = size.fileFinishedImporting("modules/share/useAutocompleter.tsx");

export default function useAutocompleter(searchOptions) {
  let _undefined;
  let c1;
  let items2;
  let options;
  let tmp2;
  searchOptions = searchOptions.searchOptions;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  let tmp = _slicedToArray(react.useState({ results: [], query: "", isSearching: false }), 2);
  [tmp2, c1] = tmp;
  const tmp3 = searchOptions(6786)(() => {
    let obj = new searchOptions(c1[3])((results, query) => {
      obj = { results, query, isSearching: obj.isSearching };
      c1(obj);
    });
    obj.setLimit(20);
    obj.search("");
    return obj;
  });
  _slicedToArray = tmp3;
  const items = [tmp3];
  const effect = react.useEffect(() => () => options.destroy(), items);
  const items1 = [tmp3, searchOptions];
  const effect1 = react.useEffect(() => {
    const tmp2 = null != searchOptions && tmp !== options.options;
    if (tmp2) {
      options.setOptions(searchOptions);
    }
  }, items1);
  let obj = {
    search: react.useCallback((arg0) => {
      let isSearching;
      let query;
      let resultTypes;
      ({ query, resultTypes } = arg0);
      let obj = options;
      let tmp = null != options.resultTypes;
      if (tmp) {
        const resultTypes2 = obj.resultTypes;
        let tmp2 = resultTypes.length === resultTypes2.size && resultTypes.every((item) => resultTypes2.has(item));
        tmp = tmp2;
      }
      if (!tmp) {
        obj.setResultTypes(resultTypes);
        let num = 20;
        const setLimit = obj.setLimit;
        if (1 === resultTypes.length) {
          num = 50;
        }
        setLimit(num);
      }
      const search = obj.search;
      let str = "";
      if ("" !== query.trim()) {
        str = query;
      }
      search(str);
      c1((isSearching) => {
        let tmp2 = isSearching;
        if (isSearching.isSearching !== isSearching.isSearching) {
          const obj = { isSearching: tmp.isSearching };
          const merged = Object.assign(isSearching);
          tmp2 = obj;
        }
        return tmp2;
      });
    }, items2)
  };
  items2 = [tmp3];
  let merged = Object.assign(tmp2);
  return obj;
};
