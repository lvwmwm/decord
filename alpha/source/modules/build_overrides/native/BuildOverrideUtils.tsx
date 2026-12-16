// Module ID: 12475
// Function ID: 12476
// Name: build_overrides/BuildOverrideUtils
// Dependencies: [5, 11918, 1382, 8097, 5739, 12476, 12477, 11102, 1379, 2]
// Exports: refreshBuildOverride, setBuildOverrideFromLink, toggleOverride

// Module 12475 (build_overrides/BuildOverrideUtils)
import BuildOverrideUtils from "BuildOverrideUtils" /* 1379 */;
import getRequestFailureMessageDefault from "getRequestFailureMessage" /* 8097 */;
import BundleUpdaterDefault from "BundleUpdater" /* 11102 */;
import ApplyBuildOverrideUtils from "ApplyBuildOverrideUtils" /* 12476 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import BuildOverrideStore from "BuildOverrideStore" /* 11918 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import size from "module_2" /* 2 */;

let c4, c5;

let tmp;
const actions_AlertActionCreatorsDefault = tmp(5739);
function showRequestFailure(title, arg1) {
  const tmp3 = getRequestFailureMessageDefault(arg1);
  let flag = null != tmp3;
  if (flag) {
    obj = { title, body: tmp3, isDismissable: true };
    const tmpResult = actions_AlertActionCreatorsDefault;
    tmpResult.show(obj);
    flag = true;
  }
  return flag;
}
function setBuildOverrideForBranch(id) {
  obj = { type: "branch", id };
  setBuildOverride(obj);
}
function setBuildOverride() {
  return obj(...arguments);
}
let obj = function _setBuildOverride() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_1;
    let obj6;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let tmp;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let closure_2 = tmp2;
            tmp = undefined;
            const obj7 = {};
            obj7[str] = closure_0;
            c3 = 1;
            c4 = 1;
            const obj8 = { value: obj6.applyStaffBuildOverride(obj7), done: false };
            obj6 = ApplyBuildOverrideUtils;
            return obj8;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          tmp = value;
          if (200 === tmp.status) {
            obj = closure_130_0(closure_130_2[6]);
            const result = obj.recordDeviceBuildOverride(closure_0);
          }
          if (!closure_130_6("Override Error", tmp)) {
            if (400 !== tmp.status) {
              const obj4 = closure_130_1(closure_130_2[7]);
              const result1 = obj4.checkForUpdateAndReload();
            } else {
              const obj10 = { title: "Override Error", body: tmp.body[closure_130_5], isDismissable: true };
              const obj2 = closure_130_1(closure_130_2[4]);
              obj2.show(obj10);
            }
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp33) {
        c4 = 3;
        throw tmp33;
      }
    }
  });
  return obj(...arguments);
};
function clearBuildOverride() {
  return obj(...arguments);
}
obj = function _clearBuildOverride() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj5;
    if (c5 === 2) {
      c5 = 3;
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
      let c3;
      try {
        let closure_1;
        let closure_0;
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
            closure_1 = tmp;
            closure_0 = undefined;
            c3 = 1;
            c4 = 2;
            c5 = 1;
            const obj6 = { value: obj5.clearBuildOverride(), done: false };
            obj5 = ApplyBuildOverrideUtils;
            return obj6;
          }
        } else if (1 === c4) {
          c3 = 0;
          closure_1 = closure_2;
          closure_129_6("Clear Override Error", closure_2);
          throw closure_1;
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          closure_0 = value;
          c3 = 0;
          if (400 !== closure_0.status) {
            const obj3 = closure_129_1(closure_129_2[7]);
            const result = obj3.checkForUpdateAndReload();
          } else {
            const obj8 = { title: "Clear Override Error", body: closure_0.body, isDismissable: true };
            obj = closure_129_1(closure_129_2[4]);
            obj.show(obj8);
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp24) {
        closure_2 = tmp24;
        if (0 === c3) {
          c5 = 3;
          throw tmp24;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _toggleOverride() {
  let currentBuildOverride;
  obj = _asyncToGenerator(async (arg0, value) => {
    let tmp39Result;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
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
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp3;
            let c1 = 0;
            closure_0 = undefined;
            const overrides = currentBuildOverride.getCurrentBuildOverride().overrides;
            let id;
            const obj9 = currentBuildOverride;
            if (overrides != null) {
              if (overrides[str] != null) {
                id = tmp18.id;
              }
            }
            const buildOverride = obj9.getBuildOverride(tmp37);
            const override = buildOverride.override;
            let id1;
            if (override != null) {
              const targetBuildOverride = override.targetBuildOverride;
              if (targetBuildOverride != null) {
                if (targetBuildOverride[str] != null) {
                  id1 = tmp23.id;
                }
              }
            }
            if (id === id1) {
              clearBuildOverride();
            } else if (null != buildOverride.payload) {
              const obj10 = BuildOverrideUtils;
              const tmp39 = require;
              if (obj10.isManualBuildOverrideLink(closure_0)) {
                if (null != id1) {
                  setBuildOverrideForBranch(id1);
                  c4 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                }
              }
              c3 = 1;
              c4 = 1;
              const obj5 = { value: tmp39Result.applyPublicBuildOverride(buildOverride.payload), done: false };
              tmp39Result = tmp39(dependencyMap[5]);
              return obj5;
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_0 = value;
          if (closure_130_6("Override Error", closure_0)) {
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } else if (400 !== closure_0.status) {
            const obj3 = closure_130_1(closure_130_2[7]);
            const result = obj3.checkForUpdateAndReload();
          } else {
            const obj7 = { title: "Override Error", body: closure_0.body[closure_130_5], isDismissable: true };
            obj = closure_130_1(closure_130_2[4]);
            obj.show(obj7);
          }
        }
        c4 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp29) {
        c4 = 3;
        throw tmp29;
      }
    }
  });
  return obj(...arguments);
};
obj = function _setBuildOverrideFromLink() {
  let currentBuildOverride;
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj5;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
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
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp2;
            let closure_1 = tmp;
            closure_0 = undefined;
            const overrides = currentBuildOverride.getCurrentBuildOverride().overrides;
            let id;
            const obj9 = currentBuildOverride;
            const tmp36 = closure_0;
            if (overrides != null) {
              if (overrides[str] != null) {
                id = tmp20.id;
              }
            }
            const buildOverride = obj9.getBuildOverride(tmp36);
            const override = buildOverride.override;
            let id1;
            if (override != null) {
              const targetBuildOverride = override.targetBuildOverride;
              if (targetBuildOverride != null) {
                if (targetBuildOverride[str] != null) {
                  id1 = tmp25.id;
                }
              }
            }
            if (id !== id1) {
              if (null != buildOverride.payload) {
                c3 = 1;
                c4 = 1;
                const obj6 = { value: obj5.applyPublicBuildOverride(buildOverride.payload), done: false };
                obj5 = ApplyBuildOverrideUtils;
                return obj6;
              }
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          closure_0 = value;
          if (closure_130_6("Override Error", closure_0)) {
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } else if (400 !== closure_0.status) {
            const obj3 = closure_130_1(closure_130_2[7]);
            const result = obj3.checkForUpdateAndReload();
          } else {
            const obj8 = { title: "Override Error", body: closure_0.body[closure_130_5], isDismissable: true };
            obj = closure_130_1(closure_130_2[4]);
            obj.show(obj8);
          }
        }
        c4 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp28) {
        c4 = 3;
        throw tmp28;
      }
    }
  });
  return obj(...arguments);
};
let str = "discord_ios";
if (PlatformUtils.isAndroid()) {
  str = "discord_android";
}
let result = size.fileFinishedImporting("modules/build_overrides/native/BuildOverrideUtils.tsx");

export const DEVICE_FIELD = str;
export { setBuildOverrideForBranch };
export { setBuildOverride };
export function refreshBuildOverride() {
  obj = BundleUpdaterDefault;
  const result = obj.checkForUpdateAndReload();
}
export { clearBuildOverride };
export function toggleOverride() {
  return obj(...arguments);
}
export function setBuildOverrideFromLink() {
  return obj(...arguments);
}
