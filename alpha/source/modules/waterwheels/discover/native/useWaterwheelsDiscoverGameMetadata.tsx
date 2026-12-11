// Module ID: 18551
// Function ID: 18552
// Name: useWaterwheelsDiscoverGameMetadata
// Dependencies: [5, 32, 19, 2146, 9375, 2]
// Exports: default

// Module 18551 (useWaterwheelsDiscoverGameMetadata)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GameStore from "GameStore" /* 2146 */;
import size from "module_2" /* 2 */;

let c1, c4, set;

const result = size.fileFinishedImporting("modules/waterwheels/discover/native/useWaterwheelsDiscoverGameMetadata.tsx");

export default function useWaterwheelsDiscoverGameMetadata(arg0, arg1) {
  let closure_2;
  let first;
  let game;
  let closure_0 = arg1;
  let items = [arg1];
  const memo = react.useMemo(() => {
    set = new Set();
    const iter = closure_0[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      if ("game_card" === nextResult.card.layout.type) {
        let addResult = set.add(tmp3.card.layout.card.gameId);
        if (null != tmp3.card.layout.attribution) {
          let addResult1 = set.add(tmp3.card.layout.attribution.gameId);
        }
      }
      continue;
    }
    const items = [...set];
    return items;
  }, items);
  const items1 = [arg0, memo];
  const json = JSON.stringify(items1);
  [first, closure_2] = react.useState(null);
  const items2 = [json];
  const effect = react.useEffect(function() {
    let abortController;
    function load() {
      return obj(...arguments);
    }
    let obj = function _load() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let c3;
          try {
            c4 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                closure_0 = tmp;
                c3 = 2;
                c1 = 3;
                c4 = 1;
                const obj5 = { value: obj2.fetchGamesWithSupplementalData(found), done: false };
                obj2 = found(abortController[4]);
                return obj5;
              }
            } else if (1 === c1) {
              c3 = 0;
              const _clearTimeout3 = clearTimeout;
              clearTimeout(closure_128_2);
              const tmp22 = tmp34;
              if (!closure_128_1.signal.aborted) {
                tmp34(c1);
              }
              throw tmp22;
            } else {
              if (2 === c1) {
                c3 = 1;
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                const _clearTimeout = clearTimeout;
                clearTimeout(closure_128_2);
                if (!closure_128_1.signal.aborted) {
                  tmp34(c1);
                }
                c4 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                c3 = 1;
              }
              c3 = 0;
              const _clearTimeout2 = clearTimeout;
              clearTimeout(closure_128_2);
              if (!closure_128_1.signal.aborted) {
                tmp34(c1);
              }
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp34) {
            if (0 === c3) {
              c4 = 3;
              throw tmp34;
            } else if (1 === tmp36) {
              c1 = 1;
            } else {
              c1 = 2;
            }
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = abortController;
    const tmp2 = _slicedToArray(JSON.parse(abortController), 2);
    const arr = tmp2[1];
    if (null != tmp2[0]) {
      let timeout;
      const found = arr.filter((item) => null == game.getGame(item));
      if (0 !== found.length) {
        const _AbortController = AbortController;
        const self = this;
        const self2 = this;
        abortController = new AbortController();
        const _setTimeout = setTimeout;
        timeout = setTimeout(() => closure_2(abortController), 5000);
        load();
        return () => {
          clearTimeout(closure_2);
          abortController.abort();
        };
      } else {
        const tmp3 = timeout;
        timeout(tmp);
      }
    }
  }, items2);
  const tmp5 = null == arg0 || memo.every((item) => null != game.getGame(item)) || first === json;
  return tmp5;
};
