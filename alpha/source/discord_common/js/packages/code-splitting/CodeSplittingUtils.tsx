// Module ID: 5219
// Function ID: 5220
// Name: CodeSplittingUtils
// Dependencies: [32, 19, 21, 5220, 2]
// Exports: LazyLibrary, loaderMaker, makeLazy, makeLazyWithPreload

// Module 5219 (CodeSplittingUtils)
import Fragment from "Fragment" /* 21 */;
import importWithRetry from "importWithRetry" /* 5220 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

let closure_3, first, merged1, obj1, obj6, obj7, str2, tmp, tmp10, tmp11, tmp12, tmp3Result, tmp3Result1, tmp5, tmp6, tmp7;

let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const jsx = Fragment.jsx;
let size = size_mod;
const result = size.fileFinishedImporting("../discord_common/js/packages/code-splitting/CodeSplittingUtils.tsx");
for (const key10027 in importWithRetry) {
  let tmp3 = key10027;
  exports[key10027] = importWithRetry[key10027];
  continue;
}

export function loaderMaker() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "transparent";
  }
  return () => {
    size = { position: "absolute", width: "100%", height: "100%", backgroundColor: str };
    return <div style={size} />;
  };
}
export function makeLazy(memo) {
  let createPromise;
  let name;
  let webpackId;
  ({ createPromise: require, webpackId: dependencyMap, renderLoader: _slicedToArray, name } = memo);
  let flag = memo.memo;
  if (flag === undefined) {
    flag = false;
  }
  let obj = name;
  let closure_4 = name.lazy(() => {
    const obj = importWithRetry;
    const obj2 = { createPromise: require, webpackId: dependencyMap, name };
    return obj.importWithRetry(obj2);
  });
  class Wrapper {
    constructor(arg0) {
      let tmpResult;
      const Suspense = react.Suspense;
      if (null != _slicedToArray) {
        tmpResult = tmp2();
      } else {
        const transparent = "transparent";
        const obj = { style: size };
        size = { position: "absolute", width: "100%", height: "100%", backgroundColor: "transparent" };
        tmpResult = tmp("div", obj);
      }
      const merged = Object.assign(arg0);
      return <Suspense fallback={tmpResult}>{null}</Suspense>;
    }
  }
  let memoResult = Wrapper;
  if (flag) {
    memoResult = obj.memo(Wrapper);
  }
  if (!name) {
    name = "Unknown";
  }
  memoResult.displayName = "Suspense(" + name + ")";
  return memoResult;
}
export function makeLazyWithPreload(arg0) {
  let createPromise;
  let memo;
  let name;
  let webpackId;
  const f129220 = (result) => {
    closure_4 = result.default;
    return result;
  };
  ({ createPromise: require, webpackId: dependencyMap, renderLoader: _slicedToArray, name, memo } = arg0);
  if (memo === undefined) {
    memo = false;
  }
  react = null;
  let c4 = null;
  let obj = react;
  let closure_5 = react.lazy(function importPromise() {
    if (null == closure_3) {
      const obj2 = { createPromise: require, webpackId: dependencyMap };
      const obj = importWithRetry;
      const importWithRetryResult = obj.importWithRetry(obj2);
      closure_3 = importWithRetryResult.then(f129220);
    }
    return closure_3;
  });
  class Wrapper {
    constructor(arg0) {
      tmp = closure_3;
      first = closure_2(closure_3.useState(() => closure_1_4), 1)[0];
      if (null != first) {
        tmp10 = jsx;
        obj1 = {};
        tmp11 = obj1;
        tmp12 = arg0;
        merged = Object.assign(arg0);
        tmp3Result1 = jsx(first, obj1);
      } else {
        tmp3 = jsx;
        Suspense = tmp.Suspense;
        if (null != renderLoader) {
          tmp3Result = renderLoader();
        } else {
          str = "transparent";
          transparent = "transparent";
          obj = { style: null };
          size = { position: "absolute", width: "100%", height: "100%", backgroundColor: null };
          size.backgroundColor = "transparent";
          obj.style = size;
          str2 = "div";
          tmp3Result = tmp3("div", obj);
        }
        obj6 = { fallback: null, children: null };
        obj6.fallback = tmp3Result;
        tmp5 = closure_5;
        obj7 = {};
        tmp6 = obj7;
        tmp7 = arg0;
        merged1 = Object.assign(arg0);
        obj6.children = tmp3(closure_5, obj7);
        tmp3Result1 = tmp3(Suspense, obj6);
      }
      return tmp3Result1;
    }
  }
  let memoResult = Wrapper;
  if (memo) {
    memoResult = obj.memo(Wrapper);
  }
  if (!name) {
    name = "Unknown";
  }
  memoResult.displayName = "Suspense(" + name + ")";
  memoResult.preload = () => {
    if (null == closure_3) {
      const obj2 = { createPromise: require, webpackId: dependencyMap };
      const obj = importWithRetry;
      const importWithRetryResult = obj.importWithRetry(obj2);
      closure_3 = importWithRetryResult.then(f129220);
    }
  };
  return memoResult;
}
export function LazyLibrary(arg0) {
  let c2;
  let createPromise;
  let render;
  let renderFallback;
  let tmp2;
  let webpackId;
  ({ createPromise: require, webpackId: dependencyMap } = arg0);
  _slicedToArray = undefined;
  ({ render, renderFallback } = arg0);
  [tmp2, c2] = react.useState(null);
  _slicedToArray(react.useState(null), 2);
  const effect = react.useEffect(() => {
    const obj = importWithRetry;
    const obj2 = { createPromise: require, webpackId: dependencyMap };
    const importWithRetryResult = obj.importWithRetry(obj2);
    importWithRetryResult.then((result) => closure_1_2(result.default));
  }, []);
  return null == tmp2 ? renderFallback() : render(tmp2);
}
