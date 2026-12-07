// Module ID: 20276
// Function ID: 20277
// Name: InterestPickerStep
// Dependencies: [32, 19, 21, 8920, 18472, 20277, 20274, 1244, 20278, 2]
// Exports: default

// Module 20276 (InterestPickerStep)
import Fragment from "Fragment" /* 21 */;
import SentryUtilsDefault from "SentryUtils" /* 1244 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let react = react_mod;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerStep.tsx");

export default function InterestPickerStep(navigation) {
  let closure_2;
  let ref;
  navigation = navigation.navigation;
  let setPicks;
  react = undefined;
  let onComplete = navigation.route.params.onComplete;
  const first = setPicks(react.useState(() => {
    const obj = navigation(closure_2[3]);
    return obj.getWaterwheelsDiscoverEnabled("nuf_interest_picker_step", false);
  }), 1)[0];
  let obj = navigation(18472);
  const interestPickerGameList = obj.useInterestPickerGameList("InterestPickerStep");
  const tmp5 = onComplete(20277)("InterestPickerStep");
  dependencyMap = tmp5;
  let obj2 = navigation(20274);
  setPicks = obj2.useInterestPickerPicks().setPicks;
  react = react.useRef(false);
  const items = [navigation, onComplete, setPicks];
  const tmp4 = onComplete;
  onComplete = react.useCallback((arg0, arg1) => {
    if (!ref.current) {
      tmp.current = true;
      setPicks(arg0);
      if (null == onComplete) {
        const obj2 = { tags: { reason: "missing_on_complete" } };
        const obj = SentryUtilsDefault;
        obj.captureMessage("waterwheels picker step missing completion callback", obj2);
        navigation.goBack();
      } else {
        tmp5(arg1);
      }
    }
  }, items);
  const items1 = [tmp5, onComplete];
  const effect = react.useEffect(() => {
    if (null == closure_2) {
      callback([], true);
    }
  }, items1);
  let tmp8 = null;
  if (null != tmp5) {
    tmp8 = null;
    if (null != interestPickerGameList) {
      const obj3 = { arm: interestPickerGameList, catalog: tmp5, discoverEnabled: first, onComplete };
      tmp8 = onComplete(tmp4(20278), obj3);
    }
  }
  return tmp8;
};
