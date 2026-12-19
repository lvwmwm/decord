// Module ID: 7905
// Function ID: 7906
// Name: frameLaunchData
// Dependencies: [5, 2173, 7906, 7915, 5488, 7916, 5391, 7735, 2]
// Exports: loadLaunchCSP, prefetchFrameLaunchData, prefetchLaunchTicket

// Module 7905 (frameLaunchData)
import loadEmbeddedAppCSPForLaunch from "loadEmbeddedAppCSPForLaunch" /* 7906 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 7915 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationStore from "ApplicationStore" /* 2173 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c2, closure_0, closure_2, type;

const f130272 = async (arg0) => {
  const status = arg0;
  let c3 = 0;
  let c4 = 0;
  return (async (arg0, value) => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        return { value, done: true };
      } else {
        return { value: "JSON", done: "+95" };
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
            return { value, done: true };
          } else {
            closure_2 = tmp4;
            closure_1 = undefined;
            c3 = 1;
            c4 = 1;
            const obj4 = { value: closure_2_1(closure_2_2[2])(status, closure_1), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          return { value, done: true };
        } else {
          closure_1 = value;
          status.setStatus(closure_2_5[closure_1]);
          c4 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp16) {
        c4 = 3;
        throw tmp16;
      }
    }
  })();
};
const f130273 = function() {
  return closure_0(...arguments);
};
let obj = {};
obj[loadEmbeddedAppCSPForLaunch.EmbeddedAppCSPSource.SKIPPED] = FrameLaunchTimingTypes.StepStatus.SKIPPED;
obj[loadEmbeddedAppCSPForLaunch.EmbeddedAppCSPSource.CACHED] = FrameLaunchTimingTypes.StepStatus.CACHED;
obj[loadEmbeddedAppCSPForLaunch.EmbeddedAppCSPSource.IN_FLIGHT] = FrameLaunchTimingTypes.StepStatus.IN_FLIGHT;
obj[loadEmbeddedAppCSPForLaunch.EmbeddedAppCSPSource.FETCHED] = FrameLaunchTimingTypes.StepStatus.OK;
obj[loadEmbeddedAppCSPForLaunch.EmbeddedAppCSPSource.HOVER_PREFETCHED] = FrameLaunchTimingTypes.StepStatus.HOVER_PREFETCHED;
obj[loadEmbeddedAppCSPForLaunch.EmbeddedAppCSPSource.HOVER_IN_FLIGHT] = FrameLaunchTimingTypes.StepStatus.HOVER_IN_FLIGHT;
const result = size.fileFinishedImporting("modules/frames/timing/frameLaunchData.tsx");

export function loadLaunchCSP(span, c0, arg2) {
  let closure_1 = arg2;
  span = span.span;
  _require = undefined;
  const CSP = require("FrameLaunchTimingTypes").LaunchStep.CSP;
  _require = _asyncToGenerator(f130272);
  return span(CSP, f130273);
}
export function prefetchLaunchTicket(NOOP_FRAME_LAUNCH_TIMING, applicationId, conjurePreviewSurface) {
  let closure_1 = conjurePreviewSurface;
  const span = NOOP_FRAME_LAUNCH_TIMING.span;
  _require = undefined;
  const PROXY_TICKET = require("FrameLaunchTimingTypes").LaunchStep.PROXY_TICKET;
  _require = _asyncToGenerator(async (arg0) => {
    const status = arg0;
    let c3 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj5;
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: "+95" };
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
              return { value, done: true };
            } else {
              closure_2 = tmp4;
              type = tmp;
              c3 = 1;
              c4 = 1;
              const tmp19 = conjurePreviewSurface(closure_2_2[4])(type);
              const obj4 = { value: obj5.prefetchProxyTicket(status, tmp19, type.type), done: false };
              obj5 = status(closure_2_2[5]);
              return obj4;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            return { value, done: true };
          } else {
            if (value.alreadyPrefetched) {
              status.setStatus(status(closure_2_2[3]).StepStatus.PREFETCHED);
            }
            c4 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp11) {
          c4 = 3;
          throw tmp11;
        }
      }
    })();
  });
  const spanResult = span(PROXY_TICKET, function() {
    return closure_0(...arguments);
  });
  obj = require("utils/FunctionUtils");
  obj.ignoreErrors(spanResult);
}
export function prefetchFrameLaunchData(applicationId, NOOP_FRAME_LAUNCH_TIMING, arg2) {
  let closure_1 = arg2;
  const span = NOOP_FRAME_LAUNCH_TIMING.span;
  _require = undefined;
  const CSP = require("FrameLaunchTimingTypes").LaunchStep.CSP;
  _asyncToGenerator(f130272);
  const span2 = NOOP_FRAME_LAUNCH_TIMING.span;
  _require = undefined;
  const spanResult = span(CSP, f130273);
  const APPLICATION = require("FrameLaunchTimingTypes").LaunchStep.APPLICATION;
  _require = _asyncToGenerator(async (arg0, value) => {
    closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const obj5 = closure_0;
            const tmp14 = closure_0;
            if (hydrated.isHydrated(closure_0)) {
              obj5.setStatus(closure_0(dependencyMap[3]).StepStatus.CACHED);
            }
            const useApplication = closure_0(dependencyMap[7]).useApplication;
            const items = [tmp14];
            c2 = 1;
            c1 = 1;
            const obj4 = { value: useApplication.fetchMany(items), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c1 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp9) {
        c1 = 3;
        throw tmp9;
      }
    }
  });
  let items = [
    spanResult,
    span2(APPLICATION, function() {
      return closure_0(...arguments);
    })
  ];
  Promise.allSettled(items);
}
