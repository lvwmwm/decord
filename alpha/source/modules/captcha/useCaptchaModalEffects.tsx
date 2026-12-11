// Module ID: 20240
// Function ID: 20241
// Name: useCaptchaModalEffects
// Dependencies: [19, 1071, 5771, 5996, 1258, 2]
// Exports: default

// Module 20240 (useCaptchaModalEffects)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let dependencyMap;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/captcha/useCaptchaModalEffects.tsx");

export default function useCaptchaModalEffects(arg0) {
  let analyticsType;
  let closure_2;
  let constants;
  ({ onReject: require, analyticsType } = arg0);
  if (analyticsType === undefined) {
    analyticsType = "Guild Join Captcha";
  }
  dependencyMap = react.useRef(true);
  const tmp = analyticsType(5771)(() => {
    let ref;
    return () => {
      if (ref.current) {
        if (closure_1_0 != null) {
          tmp(require("SharedCaptchaUtils").CaptchaError.CANCEL);
        }
      }
    };
  });
  const items = [analyticsType];
  const effect = react.useEffect(() => {
    let ref;
    let type;
    let obj = AnalyticsUtilsDefault;
    let obj2 = { type: analyticsType };
    obj.track(AnalyticEvents.OPEN_MODAL, obj2);
    return () => {
      if (ref.current) {
        const obj2 = { type };
        const obj = analyticsType(ref[4]);
        obj.track(constants.MODAL_DISMISSED, obj2);
      }
    };
  }, items);
  return function onCaptchaAttempted() {
    closure_2.current = false;
  };
};
