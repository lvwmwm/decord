// Module ID: 15185
// Function ID: 15186
// Name: conjurePreviewBotConnection
// Dependencies: [5, 7821, 7813, 2]
// Exports: refreshAfterConjurePreviewBotReady, requestConjurePreviewBot

// Module 15185 (conjurePreviewBotConnection)
import ConjureActionCreators from "ConjureActionCreators" /* 7813 */;
import conjureProjectSockets from "conjureProjectSockets" /* 7821 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c4, c5, set;

function settle(arg0) {
  let items = map.get(arg0);
  obj = map;
  if (items == null) {
    items = [];
  }
  obj.delete(arg0);
  for (const item10011 of items) {
    let item10011Result = item10011();
    continue;
  }
}
let obj = function _refreshAfterConjurePreviewBotReady() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj2;
    let closure_0 = arg0;
    if (c5 === 2) {
      c5 = 3;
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
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            c3 = 1;
            c4 = 2;
            c5 = 1;
            const obj5 = { value: obj2.getProject(closure_0), done: false };
            obj2 = ConjureActionCreators;
            return obj5;
          }
        } else {
          if (1 === c4) {
            c3 = 0;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
          }
          closure_130_4(closure_0);
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp13) {
        if (0 === c3) {
          c5 = 3;
          throw tmp13;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
const map = new Map();
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewBotConnection.tsx");

export const CONJURE_PREVIEW_BOT_WAIT_MS = 5000;
export function requestConjurePreviewBot(arg0) {
  let closure_0 = arg0;
  const promise = new Promise((arg0) => {
    set = map.set;
    let items1 = map.get(closure_0);
    if (items1 == null) {
      items1 = [];
    }
    const items = [];
    items[HermesBuiltin.arraySpread(items, items1, 0)] = arg0;
    const result = set(tmp3, items);
    const timerId = setTimeout(arg0, 20000);
    obj = conjureProjectSockets;
    if (!obj.sendOnConjureSocket(closure_0, "builder opened", (sendBuilderOpened) => sendBuilderOpened.sendBuilderOpened())) {
      settle(closure_0);
    }
  });
  return promise;
}
export function refreshAfterConjurePreviewBotReady() {
  return obj(...arguments);
}
