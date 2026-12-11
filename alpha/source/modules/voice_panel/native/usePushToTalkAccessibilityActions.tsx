// Module ID: 20159
// Function ID: 20160
// Name: usePushToTalkAccessibilityActions
// Dependencies: [19, 1113, 2]
// Exports: default

// Module 20159 (usePushToTalkAccessibilityActions)
import intl3 from "intl" /* 1113 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const speak = "speak";
const stopSpeaking = "stopSpeaking";
const result = size.fileFinishedImporting("modules/voice_panel/native/usePushToTalkAccessibilityActions.tsx");

export default function usePushToTalkAccessibilityActions(arg0, arg1) {
  let items;
  let items1;
  let closure_0 = arg0;
  let closure_1 = arg1;
  let obj = {
    accessibilityActions: react.useMemo(() => {
      let items1;
      const obj = { name: null, label: null };
      if (closure_0) {
        obj.name = stopSpeaking;
        const intl2 = intl3.intl;
        obj.label = intl2.string(intl3.t.u9HEXB);
        const items = [obj];
        items1 = items;
      } else {
        obj.name = speak;
        const intl = intl3.intl;
        obj.label = intl.string(intl3.t["8w1tIR"]);
        items1 = [obj];
      }
      return items1;
    }, items),
    onAccessibilityAction: react.useCallback((nativeEvent) => {
      const actionName = nativeEvent.nativeEvent.actionName;
      if (speak === actionName) {
        closure_1(true);
      } else if (stopSpeaking === actionName) {
        closure_1(false);
      }
    }, items1)
  };
  items = [arg0];
  items1 = [arg1];
  return obj;
};
