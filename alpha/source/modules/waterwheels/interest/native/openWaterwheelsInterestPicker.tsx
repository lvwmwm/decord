// Module ID: 18344
// Function ID: 18345
// Name: openWaterwheelsInterestPicker
// Dependencies: [5, 502, 8951, 18345, 18312, 572, 18339, 5783, 18346, 2124, 2]
// Exports: default

// Module 18344 (openWaterwheelsInterestPicker)
import WaterwheelsInterestPickerModalConstants from "WaterwheelsInterestPickerModalConstants" /* 18345 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8951 */;
import size from "module_2" /* 2 */;

let obj = function _openWaterwheelsInterestPicker() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let cleanup;
    let closure_2;
    let flag;
    let handleAccountChange;
    let pushLazyResult;
    let releaseOpenFlag;
    let sum;
    let closure_0 = arg0;
    if (1 === tmp4) {
      if (arg0 === 1) {
        let c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        pushLazyResult = pickerOpen;
        if (!pickerOpen.isPickerOpen()) {
          const obj2 = closure_130_0(closure_130_2[4]);
          pushLazyResult = obj2.captureDiscoverJoinAttribution(closure_130_4, () => {

          }, closure_130_1(closure_130_2[5]));
          if (pushLazyResult.isValid()) {
            sum = sum + 1;
            let c2 = sum;
            closure_130_4.addChangeListener(handleAccountChange);
            const obj3 = closure_130_0(closure_130_2[6]);
            let result = obj3.setInterestPickerOpen(true);
            let c4 = 2;
            const obj4 = closure_130_1(closure_130_2[7]);
            const obj8 = { edit: flag };
            pushLazyResult = obj4.pushLazy(closure_130_3(async () => {
              let c1;
              let v3;
              await c0(paths[9])(paths[8], paths.paths);
              return arg1.default;
            }), obj8, closure_130_6);
            let c5 = 4;
            c6 = 1;
            const obj9 = { value: pushLazyResult, done: false };
            return obj9;
          } else {
            const disposeResult = pushLazyResult.dispose();
          }
        }
      }
    } else if (2 === tmp4) {
      c4 = 0;
      pushLazyResult = cleanup();
      throw closure_3;
    } else {
      if (3 === tmp4) {
        c4 = 1;
        releaseOpenFlag();
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        const tmp7 = cleanup();
        c6 = 3;
        obj = { value, done: true };
        return obj;
      } else {
        c4 = 1;
      }
      c4 = 0;
      cleanup();
    }
    await "JSON";
    flag = closure_0;
    if (closure_0 === undefined) {
      flag = false;
    }
    releaseOpenFlag = function releaseOpenFlag() {
      if (c2 === closure_2_7) {
        obj = closure_2_0(closure_2_2[6]);
        const result = obj.setInterestPickerOpen(false);
      }
    };
    cleanup = function cleanup() {
      closure_2_4.removeChangeListener(handleAccountChange);
      assert.dispose();
    };
    handleAccountChange = function handleAccountChange() {
      if (!assert.isValid()) {
        if (c2 === closure_2_7) {
          obj = closure_2_0(closure_2_2[6]);
          const result = obj.setInterestPickerOpen(false);
        }
        closure_2_4.removeChangeListener(handleAccountChange);
        assert.dispose();
      }
    };
    return "formatToPlainString";
  });
  return obj(...arguments);
};
let closure_6 = WaterwheelsInterestPickerModalConstants.WATERWHEELS_INTEREST_PICKER_MODAL_KEY;
let c7 = 0;
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/openWaterwheelsInterestPicker.tsx");

export default function openWaterwheelsInterestPicker() {
  return obj(...arguments);
};
