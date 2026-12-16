// Module ID: 19293
// Function ID: 19294
// Name: useConjureDatabaseLastBackups
// Dependencies: [32, 5, 19, 19269, 19272, 2]
// Exports: default

// Module 19293 (useConjureDatabaseLastBackups)
import conjureHistoryRequests from "conjureHistoryRequests" /* 19272 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let c2, live;

function loadLastBackup() {
  return obj(...arguments);
}
let obj = function _loadLastBackup() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let c3;
    let c4;
    let c5;
    let closure_0 = arg0;
    let closure_1 = arg1;
    function newestBackup(value) {
      let num = -Infinity;
      let createdAt = null;
      const iter = value[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp3 = nextResult;
        if (!nextResult.expired) {
          obj = closure_1_0(closure_1_1[3]);
          let parseTimestampMsResult = obj.parseTimestampMs(tmp3.createdAt);
          let tmp9 = null != parseTimestampMsResult;
          if (tmp9) {
            tmp9 = tmp8 > num;
          }
          if (tmp9) {
            num = parseTimestampMsResult;
            createdAt = tmp3.createdAt;
          }
        }
        continue;
      }
      if (null == createdAt) {
        return null;
      } else {
        const obj2 = closure_1_0(closure_1_1[3]);
        const formatAuthoredAtResult = obj2.formatAuthoredAt(createdAt);
        let tmp16 = null;
        if (null != formatAuthoredAtResult.relative) {
          const obj4 = { relative: null, absolute: null };
          ({ relative: obj3.relative, absolute: obj3.absolute } = formatAuthoredAtResult);
          tmp16 = obj4;
        }
        return tmp16;
      }
    }
    const obj3 = conjureHistoryRequests;
    await obj3.fetchDatabaseRestorePoints(closure_0, closure_1);
    return newestBackup(arg1);
  });
  return obj(...arguments);
};
let _slicedToArray = _slicedToArray_mod;
let backups = { preview: null, live: null };
const result = size.fileFinishedImporting("modules/conjure/settings/useConjureDatabaseLastBackups.tsx");

export default function useConjureDatabaseLastBackups(projectId, arg1, arg2) {
  let closure_2;
  let tmp2;
  let closure_0 = projectId;
  let closure_1 = arg1;
  _slicedToArray = arg2;
  obj = { projectId, backups };
  let tmp = _slicedToArray(react.useState(obj), 2);
  [tmp2, _asyncToGenerator] = tmp;
  let items = [projectId, arg1, arg2];
  const effect = react.useEffect(() => {
    function load() {
      return obj(...arguments);
    }
    obj = function _load() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj6;
        if (live === 2) {
          live = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            let preview;
            live = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                live = 3;
                throw value;
              } else if (arg0 === 2) {
                live = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                let resolved;
                projectId = undefined;
                closure_1 = undefined;
                preview = undefined;
                live = undefined;
                if (closure_1) {
                  resolved = closure_2_6(projectId, "preview");
                } else {
                  resolved = Promise.resolve(null);
                }
                const items = [resolved, ];
                if (closure_1) {
                  let resolved1;
                  const tmp16 = c2;
                  if (!tmp16) {
                    resolved1 = Promise.resolve(null);
                  }
                  items[1] = resolved1;
                  c2 = 1;
                  live = 1;
                  const obj4 = { value: all(items), done: false };
                  return obj4;
                }
                resolved1 = closure_2_6(projectId, "stable");
              }
            } else if (arg0 === 1) {
              live = 3;
              throw value;
            } else if (arg0 === 2) {
              live = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              projectId = value;
              closure_1 = closure_2_2(projectId, 2);
              preview = closure_1[0];
              live = closure_1[1];
              const tmp31 = closure_129_0;
              if (tmp31) {
                obj = { projectId, backups: obj6 };
                obj6 = { preview, live };
                live(obj);
              }
              live = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp21) {
            live = 3;
            throw tmp21;
          }
        }
      });
      return obj(...arguments);
    };
    let c0 = true;
    const tmp = load();
    return () => {
      c0 = false;
    };
  }, items);
  if (tmp2.projectId === projectId) {
    backups = tmp2.backups;
  }
  return backups;
};
