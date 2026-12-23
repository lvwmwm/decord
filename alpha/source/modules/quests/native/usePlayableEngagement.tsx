// Module ID: 20252
// Function ID: 20253
// Name: usePlayableEngagement
// Dependencies: [19, 572, 7189, 1715, 2]
// Exports: default

// Module 20252 (usePlayableEngagement)
import DispatcherDefault from "Dispatcher" /* 572 */;
import _mod1715 from "module_1715" /* 1715 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7189 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_4 = { code: "(function usePlayableEngagementTsx1(_event,manager){let[scheduleOnRN,onTouch]=this.__closure;manager.fail();scheduleOnRN(onTouch);})" };
const result = size.fileFinishedImporting("modules/quests/native/usePlayableEngagement.tsx");

export default function usePlayableEngagement(frameId, arg1) {
  let closure_1 = arg1;
  let items = [frameId];
  const callback = react.useCallback(() => {
    const obj = DispatcherDefault;
    const obj2 = { type: "PLAYABLE_ENGAGED", frameId };
    obj.dispatch(obj2);
  }, items);
  let items1 = [arg1, callback];
  return react.useMemo(() => {
    let tmp2;
    let tmp3;
    let tmp4;
    const Gesture = LegacyBaseButton.Gesture;
    const ManualResult = Gesture.Manual();
    const items = [closure_4, , ];
    const onTouchesDown = ManualResult.enabled(closure_1).onTouchesDown;
    ManualResult.enabled(closure_1);
    items[1] = _mod1715.scheduleOnRN;
    items[2] = callback;
    let c0;
    let c1;
    [tmp2, tmp3, tmp4] = items;
    function usePlayableEngagementTsx1(arg0, fail) {
      fail.fail();
      _undefined(c1);
    }
    const items1 = [tmp3, tmp4];
    usePlayableEngagementTsx1.__closure = items1;
    usePlayableEngagementTsx1.__workletHash = 17004400685734;
    usePlayableEngagementTsx1.__initData = tmp2;
    return onTouchesDown(usePlayableEngagementTsx1);
  }, items1);
};
