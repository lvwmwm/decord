// Module ID: 19976
// Function ID: 19977
// Name: useFrameLifecycle
// Dependencies: [32, 5, 19, 5580, 10108, 19977, 19978, 7836, 2160, 5584, 2]
// Exports: default

// Module 19976 (useFrameLifecycle)
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import size from "module_2" /* 2 */;

let c3;

let metroImportDefault;
let metroRequire;
({ isLaunched: metroRequire, makeFrameId: metroImportDefault } = FramesConstants);
const FrameLifecycleState = { Loading: "loading", AwaitingLaunch: "awaiting-launch", Launched: "launched", RenderingElsewhere: "rendering-elsewhere", NoApplication: "no-application", DoesNotSupportSurface: "does-not-support-surface", Error: "error" };
let result = size.fileFinishedImporting("modules/frames/useFrameLifecycle.tsx");

export default function useFrameLifecycle(applicationId) {
  let AwaitingLaunch;
  let data;
  let isLoading;
  let launch;
  let obj10;
  let surface;
  applicationId = applicationId.applicationId;
  ({ surface, launch } = applicationId);
  let callback;
  let state;
  let obj = react;
  const items = [applicationId, surface];
  const memo = react.useMemo(() => closure_2_7(applicationId, surface), items);
  const items1 = [memo];
  const memo1 = react.useMemo(() => surface, items1);
  const tmp3 = launch(memo1[5])(memo);
  const tmp4 = launch(memo1[6])(memo);
  let obj2 = applicationId(memo1[7]);
  const application = obj2.useApplication(applicationId);
  ({ data, isLoading } = application);
  let obj3 = applicationId(memo1[8]);
  const result = obj3.isEmbeddedApplication(data);
  const tmp7 = null != launch(memo1[9])(applicationId);
  const tmp8 = callback(react.useState(null), 2);
  let closure_3 = tmp8[1];
  const items2 = [memo];
  const first = tmp8[0];
  callback = react.useCallback(() => closure_3(memo), items2);
  if (closure_6(tmp3)) {
    let obj5;
    if (tmp4) {
      let obj4 = { state: obj.RenderingElsewhere };
      obj5 = obj4;
    } else {
      obj5 = { state: obj.Launched, frame: tmp3 };
    }
    obj10 = obj5;
  } else if (first === memo) {
    let obj6 = { state: obj.Error };
    obj10 = obj6;
  } else {
    let state1;
    if (tmp3 != null) {
      state1 = tmp3.state;
    }
    if ("loading" === state1) {
      obj10 = { state: obj.Loading, frame: tmp3 };
      const obj7 = { state: obj.Loading, frame: tmp3 };
    } else if (isLoading) {
      obj10 = { state: obj.Loading, frame: "isArray" };
      const obj8 = { state: obj.Loading, frame: "isArray" };
    } else {
      if (null != data) {
        if (tmp7) {
          let tmp14;
          const obj9 = { state: null };
          const tmp13 = obj;
          if (result) {
            obj9.state = tmp13.AwaitingLaunch;
            tmp14 = obj9;
          } else {
            obj9.state = tmp13.DoesNotSupportSurface;
            tmp14 = obj9;
          }
          obj10 = tmp14;
        }
      }
      obj10 = { state: obj.NoApplication };
    }
  }
  state = obj10.state;
  const items3 = [state, applicationId, memo1, launch, callback];
  const effect = obj.useEffect(() => {
    function launch() {
      return obj(...arguments);
    }
    let obj = function _launch() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        let v3;
        if (c3 === 2) {
          c3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          try {
            c3 = 2;
            if (0 === launch) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                applicationId = tmp;
                surface = 1;
                const obj5 = { applicationId, surface, launch };
                launch = 2;
                c3 = 1;
                const obj6 = { value: obj2.launchFrame(obj5), done: false };
                obj2 = closure_2_1(memo1[4]);
                return obj6;
              }
            } else {
              if (1 === tmp4) {
                surface = 0;
                c3();
              } else if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                surface = 0;
                c3 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                surface = 0;
              }
              c3 = 3;
              return { value: "JSON", done: null };
            }
          } catch (tmp13) {
            if (0 === surface) {
              c3 = 3;
              throw tmp13;
            } else {
              launch = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    if (state === AwaitingLaunch.AwaitingLaunch) {
      const tmp = launch();
    }
  }, items3);
  return obj10;
};
export { FrameLifecycleState };
