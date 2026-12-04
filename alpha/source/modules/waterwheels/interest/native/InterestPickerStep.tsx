// Module ID: 20456
// Function ID: 20457
// Name: InterestPickerStep
// Dependencies: [32, 19, 21, 8947, 18345, 20457, 20454, 18337, 1244, 20458, 2]
// Exports: default

// Module 20456 (InterestPickerStep)
import Fragment from "Fragment" /* 21 */;
import SentryUtilsDefault from "SentryUtils" /* 1244 */;
import InterestPickerActionCreators from "InterestPickerActionCreators" /* 18337 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let _slicedToArray = _slicedToArray_mod;
let jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerStep.tsx");

export default function InterestPickerStep(navigation) {
  let closure_3;
  let ref;
  navigation = navigation.navigation;
  _slicedToArray = undefined;
  let setPicks;
  let onComplete = navigation.route.params.onComplete;
  const discoverEnabled = _slicedToArray(setPicks.useState(() => {
    const obj = navigation(first[3]);
    return obj.getWaterwheelsDiscoverEnabled("nuf_interest_picker_step", false);
  }), 1)[0];
  let obj = navigation(discoverEnabled[4]);
  const interestPickerGameList = obj.useInterestPickerGameList("InterestPickerStep");
  const tmp5 = onComplete(discoverEnabled[5])("InterestPickerStep");
  _slicedToArray = tmp5;
  let obj2 = navigation(discoverEnabled[6]);
  setPicks = obj2.useInterestPickerPicks().setPicks;
  jsx = setPicks.useRef(false);
  const items = [navigation, onComplete, setPicks];
  const tmp4 = onComplete;
  onComplete = setPicks.useCallback((arg0, arg1) => {
    if (!ref.current) {
      tmp.current = true;
      setPicks(arg0);
      const obj = InterestPickerActionCreators;
      const result = obj.markInterestPickerSeen();
      if (null == onComplete) {
        const obj3 = { tags: { reason: "missing_on_complete" } };
        const obj2 = SentryUtilsDefault;
        obj2.captureMessage("waterwheels picker step missing completion callback", obj3);
        navigation.goBack();
      } else {
        tmp8(arg1);
      }
    }
  }, items);
  const items1 = [discoverEnabled, navigation];
  const effect = setPicks.useEffect(() => navigation.addListener("beforeRemove", () => {
    let waterwheelsDiscoverEnabled = discoverEnabled && !ref.current;
    if (waterwheelsDiscoverEnabled) {
      const obj = navigation(first[3]);
      waterwheelsDiscoverEnabled = obj.getWaterwheelsDiscoverEnabled("nuf_interest_picker_step", false);
    }
    if (waterwheelsDiscoverEnabled) {
      const obj2 = navigation(first[7]);
      const result = obj2.markInterestPickerSeen();
    }
  }), items1);
  const items2 = [tmp5, onComplete];
  const effect1 = setPicks.useEffect(() => {
    if (null == closure_3) {
      callback([], true);
    }
  }, items2);
  let tmp9 = null;
  const tmp2 = discoverEnabled;
  if (null != tmp5) {
    tmp9 = null;
    if (null != interestPickerGameList) {
      tmp9 = jsx(tmp4(tmp2[9]), { arm: interestPickerGameList, catalog: tmp5, discoverEnabled, onComplete });
    }
  }
  return tmp9;
};
