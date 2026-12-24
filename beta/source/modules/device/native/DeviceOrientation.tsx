// Module ID: 9170
// Function ID: 9171
// Name: DeviceOrientation
// Dependencies: [19, 17, 560, 1383, 1266, 5353, 9171, 2]
// Exports: getOrientation, getOrientationLock, handleOrientationChange, lockOrientation, restoreDefaultOrientation, setLandscapeEnabledGetter, synchronizeDefaultOrientation, unlockOrientation, useOrientation, useOrientationListener

// Module 9170 (DeviceOrientation)
import react_native from "react-native" /* 17 */;
import react_native2 from "react-native" /* 1266 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import DeviceUtils from "DeviceUtils" /* 5353 */;
import react from "react" /* 19 */;
import module_560 from "module_560" /* 560 */;
import react_native3_mod from "react-native" /* 9171 */;
import size from "module_2" /* 2 */;

const f97856 = () => {
  state.setState({ orientationLock: null });
};
function handleOrientationChange(initialOrientation) {
  let constants;
  let obj = PlatformUtils;
  if (obj.isIOS()) {
    const orientationLock = obj2.getState().orientationLock;
    const tmp3 = c10;
    if (tmp3) {
      if ("LANDSCAPE" === initialOrientation) {
        if ("LANDSCAPE" === orientationLock) {
          c9 = false;
          const orientationLock3 = obj2.getState().orientationLock;
          const tmpResult = PlatformUtils;
          if (!tmpResult.isAndroid()) {
            const tmpResult11 = PlatformUtils;
            if (tmpResult11.isIOS()) {
              const tmpResult12 = DeviceUtils;
              tmpResult12.getSystemVersionMajor() >= 16;
            }
          }
          const obj10 = react_native;
          obj10.ignoreAutoRotate(false);
          const obj11 = react_native;
          const result = obj11.unlockAllOrientations();
          const tmpResult13 = react_native2;
          tmpResult13.batchUpdates(f97856);
          c10 = false;
        }
      } else if ("PORTRAIT" === initialOrientation) {
        if ("PORTRAIT" === orientationLock) {
          c9 = false;
          const orientationLock2 = obj2.getState().orientationLock;
          const tmpResult14 = PlatformUtils;
          if (!tmpResult14.isAndroid()) {
            const tmpResult15 = PlatformUtils;
            if (tmpResult15.isIOS()) {
              const tmpResult16 = DeviceUtils;
              tmpResult16.getSystemVersionMajor() >= 16;
            }
          }
          const obj5 = react_native;
          obj5.ignoreAutoRotate(false);
          const obj6 = react_native;
          const result1 = obj6.unlockAllOrientations();
          const tmpResult17 = react_native2;
          tmpResult17.batchUpdates(f97856);
          c10 = false;
        }
      }
    }
  }
  if (c8 !== initialOrientation) {
    c8 = initialOrientation;
    const orientationLock4 = obj2.getState().orientationLock;
    const hasItem = null != orientationLock4 && closure_6.includes(orientationLock4);
    const tmp16 = c8;
    if ("LANDSCAPE" === c8) {
      if (!hasItem) {
        const tmpResult18 = react_native2;
        tmpResult18.batchUpdates(() => {
          const obj = { orientation: constants.LANDSCAPE };
          return obj2.setState(obj);
        });
      }
    }
    let tmp18 = "PORTRAIT" === tmp16;
    if (!tmp18) {
      const tmpResult19 = DeviceUtils;
      tmp18 = tmpResult19.isIpadOS() && "PORTRAITUPSIDEDOWN" === c8;
      const isIpadOSResult = tmpResult19.isIpadOS() && "PORTRAITUPSIDEDOWN" === c8;
    }
    if (tmp18) {
      tmp18 = "LANDSCAPE" !== orientationLock4;
    }
    if (tmp18) {
      const tmpResult20 = react_native2;
      tmpResult20.batchUpdates(() => {
        const obj = { orientation: constants.PORTRAIT };
        return obj2.setState(obj);
      });
    }
  }
}
function lockOrientationForiOS(PORTRAIT) {
  const obj = PlatformUtils;
  let isAndroidResult = obj.isAndroid();
  if (!isAndroidResult) {
    const tmpResult = DeviceUtils;
    isAndroidResult = tmpResult.isIpadOS() && null == PORTRAIT;
    const isIpadOSResult = tmpResult.isIpadOS() && null == PORTRAIT;
  }
  if (!isAndroidResult) {
    if (null != PORTRAIT) {
      c9 = false;
      const obj3 = react_native;
      obj3.ignoreAutoRotate(false);
      c10 = false;
      if ("LANDSCAPE" === PORTRAIT) {
        const tmp9Result = react_native;
        tmp9Result.lockToLandscapeLeft();
        const tmpResult3 = react_native2;
        tmpResult3.batchUpdates(() => {
          obj2.setState({ orientationLock: "LANDSCAPE" });
        });
      } else {
        const tmp9Result2 = react_native;
        tmp9Result2.lockToPortrait();
        const tmpResult4 = react_native2;
        tmpResult4.batchUpdates(() => {
          obj2.setState({ orientationLock: "PORTRAIT" });
        });
      }
    } else {
      let flag;
      const tmp7 = applyDefaultOrientation;
      if (_false != null) {
        flag = _false();
      }
      if (flag == null) {
        flag = false;
      }
      tmp7(flag);
    }
  }
}
function applyDefaultOrientation(flag) {
  c9 = false;
  const tmp = flag;
  if (tmp) {
    const orientationLock = obj2.getState().orientationLock;
    const obj4 = PlatformUtils;
    if (!obj4.isAndroid()) {
      const tmp9Result = PlatformUtils;
      if (tmp9Result.isIOS()) {
        const tmp9Result3 = DeviceUtils;
        tmp9Result3.getSystemVersionMajor() >= 16;
      }
    }
    const obj7 = react_native;
    obj7.ignoreAutoRotate(false);
    const obj8 = react_native;
    const result = obj8.unlockAllOrientations();
    const tmp9Result4 = react_native2;
    tmp9Result4.batchUpdates(f97856);
  } else {
    const obj = react_native;
    obj.ignoreAutoRotate(false);
    c10 = false;
    obj2 = react_native;
    obj2.lockToPortrait();
    const obj3 = react_native2;
    obj3.batchUpdates(() => {
      obj2.setState({ orientationLock: "PORTRAIT" });
    });
  }
  c9 = true;
}
const AppState = react_native.AppState;
const OrientationType = { PORTRAIT: 0, [0]: "PORTRAIT", LANDSCAPE: 1, [1]: "LANDSCAPE" };
let closure_6 = ["PORTRAIT", "PORTRAITUPSIDEDOWN"];
let obj2 = module_560.create(() => {
  let obj;
  obj = { orientation: obj.PORTRAIT, orientationLock: null };
  return obj;
});
let c8 = null;
let c9 = false;
let c10 = false;
let react_native3 = react_native3_mod;
let result = react_native3.addOrientationDegreesChangeListener(function handleOrientationDegreesChange(arg0) {
  let str = "PORTRAIT";
  const tmp = arg0 >= 0 && arg0 <= 5 || arg0 >= 355;
  if (tmp !== true) {
    str = "LANDSCAPE-RIGHT";
    const tmp2 = arg0 >= 85 && arg0 <= 95;
    if (tmp2 !== true) {
      str = "PORTRAITUPSIDEDOWN";
      const tmp3 = arg0 >= 175 && arg0 <= 185;
      if (tmp3 !== true) {
        str = "LANDSCAPE-LEFT";
        const tmp4 = arg0 >= 265 && arg0 <= 275;
        if (tmp4 !== true) {
          str = "UNKNOWN";
        }
      }
    }
  }
  if ("LANDSCAPE-LEFT" !== str) {
    if ("LANDSCAPE-RIGHT" !== str) {
      if ("PORTRAIT" === str) {
        const obj12 = obj2;
        const tmp17 = c10;
        if (tmp17) {
          if ("PORTRAIT" === obj2.getState().orientationLock) {
            c9 = false;
            const orientationLock = obj12.getState().orientationLock;
            const obj13 = PlatformUtils;
            if (!obj13.isAndroid()) {
              const tmp18Result = PlatformUtils;
              if (tmp18Result.isIOS()) {
                const tmp18Result3 = DeviceUtils;
                tmp18Result3.getSystemVersionMajor() >= 16;
              }
            }
            const obj3 = react_native;
            obj3.ignoreAutoRotate(false);
            const obj4 = react_native;
            const result = obj4.unlockAllOrientations();
            const tmp18Result4 = react_native2;
            tmp18Result4.batchUpdates(f97856);
            c10 = false;
          }
        }
      }
    }
  }
  const obj6 = obj2;
  const tmp11 = c10;
  if (tmp11) {
    if ("LANDSCAPE" === tmp10) {
      c9 = false;
      const orientationLock2 = obj6.getState().orientationLock;
      const obj14 = PlatformUtils;
      if (!obj14.isAndroid()) {
        const tmp20Result = PlatformUtils;
        if (tmp20Result.isIOS()) {
          const tmp20Result3 = DeviceUtils;
          tmp20Result3.getSystemVersionMajor() >= 16;
        }
      }
      const obj9 = react_native;
      obj9.ignoreAutoRotate(false);
      const obj10 = react_native;
      const result1 = obj10.unlockAllOrientations();
      const tmp20Result4 = react_native2;
      tmp20Result4.batchUpdates(f97856);
      c10 = false;
    }
  }
});
react_native3 = react_native3_mod;
let result1 = react_native3.addOrientationListener(handleOrientationChange);
react_native3 = react_native3_mod;
const result2 = handleOrientationChange(react_native3.getInitialOrientation());
const listener = AppState.addEventListener("change", function applyLockStateOnAppActive(event) {
  const orientationLock = obj2.getState().orientationLock;
  if ("active" === event) {
    if (null != orientationLock) {
      c9 = false;
      const obj5 = react_native;
      obj5.ignoreAutoRotate(true);
      c10 = false;
      const tmp8 = c9;
      if ("LANDSCAPE" === orientationLock) {
        const tmp9Result = react_native;
        tmp9Result.lockToLandscapeLeft();
        const obj4 = react_native2;
        obj4.batchUpdates(() => {
          obj2.setState({ orientationLock: "LANDSCAPE" });
        });
      } else {
        const tmp9Result2 = react_native;
        tmp9Result2.lockToPortrait();
        obj2 = react_native2;
        obj2.batchUpdates(() => {
          obj2.setState({ orientationLock: "PORTRAIT" });
        });
      }
      c9 = tmp8;
    }
  }
});
const result3 = size.fileFinishedImporting("modules/device/native/DeviceOrientation.tsx");

export { OrientationType };
export const useStore = obj2;
export { handleOrientationChange };
export function unlockOrientation(unlockAfterRotatingToPreviousLock) {
  c9 = false;
  unlockAfterRotatingToPreviousLock = unlockAfterRotatingToPreviousLock.unlockAfterRotatingToPreviousLock;
  const orientationLock = obj2.getState().orientationLock;
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    if (unlockAfterRotatingToPreviousLock) {
      if (null != orientationLock) {
        c10 = true;
      }
    }
  } else {
    const tmpResult = PlatformUtils;
    if (tmpResult.isIOS()) {
      DeviceUtils;
    }
  }
  const obj4 = react_native;
  obj4.ignoreAutoRotate(false);
  const obj5 = react_native;
  const result = obj5.unlockAllOrientations();
  const tmpResult4 = react_native2;
  tmpResult4.batchUpdates(f97856);
}
export function lockOrientation(PORTRAIT, flag) {
  c9 = false;
  const ignoreAutoRotate = react_native.ignoreAutoRotate;
  react_native;
  if (flag == null) {
    flag = false;
  }
  ignoreAutoRotate(flag);
  c10 = false;
  if ("LANDSCAPE" === PORTRAIT) {
    const tmpResult = react_native;
    tmpResult.lockToLandscapeLeft();
    const obj4 = react_native2;
    obj4.batchUpdates(() => {
      obj2.setState({ orientationLock: "LANDSCAPE" });
    });
  } else {
    const tmpResult2 = react_native;
    tmpResult2.lockToPortrait();
    obj2 = react_native2;
    obj2.batchUpdates(() => {
      obj2.setState({ orientationLock: "PORTRAIT" });
    });
  }
}
export { lockOrientationForiOS };
export function synchronizeDefaultOrientation() {
  const tmp = c9;
  if (tmp) {
    let flag;
    if (_false != null) {
      flag = _false();
    }
    if (flag == null) {
      flag = false;
    }
    let tmp4 = "PORTRAIT";
    const orientationLock = obj2.getState().orientationLock;
    if (flag) {
      tmp4 = null;
    }
    if (orientationLock !== tmp4) {
      applyDefaultOrientation(flag);
    }
  }
}
export function setLandscapeEnabledGetter(fn) {
  let _false;
  const obj = PlatformUtils;
  let isIOSResult = obj.isIOS();
  if (isIOSResult) {
    const tmpResult = DeviceUtils;
    isIOSResult = !tmpResult.isIpadOS();
  }
  if (isIOSResult) {
    isIOSResult = null == _false;
  }
  if (isIOSResult) {
    _false = fn;
    const tmp7 = c9;
    if (tmp7) {
      let flag;
      if (fn != null) {
        flag = fn();
      }
      if (flag == null) {
        flag = false;
      }
      let tmp10 = "PORTRAIT";
      const orientationLock = obj2.getState().orientationLock;
      if (flag) {
        tmp10 = null;
      }
      if (orientationLock !== tmp10) {
        applyDefaultOrientation(flag);
      }
    }
  }
}
export function getOrientation() {
  return obj2.getState().orientation;
}
export function getOrientationLock() {
  return obj2.getState().orientationLock;
}
export function useOrientation() {
  return obj2().orientation;
}
export function useOrientationListener(handleOrientationChange) {
  let closure_0 = handleOrientationChange;
  const items = [handleOrientationChange];
  const effect = react.useEffect(() => obj2.subscribe(handleOrientationChange), items);
}
export function restoreDefaultOrientation() {
  let state;
  const obj = PlatformUtils;
  if (obj.isIOS()) {
    const tmpResult = DeviceUtils;
    if (!tmpResult.isIpadOS()) {
      let tmp3 = "PORTRAIT";
      const obj3 = obj2;
      if ("PORTRAIT" === obj2.getState().orientationLock) {
        c9 = true;
        c10 = false;
        let flag3;
        if (_false != null) {
          flag3 = _false();
        }
        if (flag3 == null) {
          flag3 = false;
        }
        const orientationLock = obj3.getState().orientationLock;
        if (flag3) {
          tmp3 = null;
        }
        if (orientationLock !== tmp3) {
          applyDefaultOrientation(flag3);
        }
      }
    }
  }
  c9 = false;
  const orientationLock2 = obj2.getState().orientationLock;
  const tmpResult5 = PlatformUtils;
  if (!tmpResult5.isAndroid()) {
    const tmpResult6 = PlatformUtils;
    if (tmpResult6.isIOS()) {
      const tmpResult7 = DeviceUtils;
      tmpResult7.getSystemVersionMajor() >= 16;
    }
  }
  const obj7 = react_native;
  obj7.ignoreAutoRotate(false);
  const obj8 = react_native;
  const result = obj8.unlockAllOrientations();
  const tmpResult8 = react_native2;
  tmpResult8.batchUpdates(f97856);
  lockOrientationForiOS();
}
