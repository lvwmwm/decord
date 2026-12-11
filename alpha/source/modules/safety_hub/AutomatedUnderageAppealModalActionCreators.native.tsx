// Module ID: 12562
// Function ID: 12563
// Name: AutomatedUnderageAppealModalActionCreators
// Dependencies: [5, 8040, 5897, 21, 12560, 572, 8064, 5898, 8034, 5809, 8076, 2125, 2]

// Module 12562 (AutomatedUnderageAppealModalActionCreators)
import Fragment from "Fragment" /* 21 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import AgeVerificationConstants from "AgeVerificationConstants" /* 5897 */;
import SafetyHubConstants from "SafetyHubConstants" /* 8040 */;
import SafetyHubActionCreators from "SafetyHubActionCreators" /* 12560 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c2, c3, closure_0, closure_1, importDefault;

const AGE_CHECK_POLL_DELAY_MS = SafetyHubConstants.AGE_CHECK_POLL_DELAY_MS;
let closure_5 = AgeVerificationConstants.AGE_VERIFICATION_GET_STARTED_MODAL_KEY;
const jsx = Fragment.jsx;
let obj = {
  openV2(classificationId, onClose) {
    let obj = DispatcherDefault;
    obj.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_MODAL_OPEN" });
    importDefault = Math.floor(Date.now() / 1000);
    const tmp2 = (async (arg0, value) => {
      let v3;
      if (c3 === 2) {
        c3 = 3;
        const str = "Generator functions may not be called on executing generators";
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c3 = 2;
          const tmp3 = c2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_1 = tmp3;
              onClose = tmp3;
              const obj5 = onClose(c2[6]);
              c2 = 1;
              c3 = 1;
              const obj6 = { value: obj5.shouldShowManualReviewFallback(onClose(c2[7]).AgeVerificationModalEntryPoint.AUTOMATED_UNDERAGE_APPEALS), done: false };
              return obj6;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            if (value) {
              let obj3 = closure_1(c2[8]);
              const result = obj3.showManualReviewFallbackModal(onClose(c2[7]).AgeVerificationModalEntryPoint.AUTOMATED_UNDERAGE_APPEALS, closure_129_0);
            } else {
              let obj = closure_1(c2[9]);
              const obj8 = { onClose: closure_129_0 };
              obj.pushLazy(c3(async () => {
                let c1;
                let tmp;
                await tmp(c2[11])(c2[10], c2.paths);
                tmp = arg1.default;
                return () => {
                  let obj = {
                    entryPoint: closure_3_0(paths[7]).AgeVerificationModalEntryPoint.AUTOMATED_UNDERAGE_APPEALS,
                    onClose() {
                      let tmp;
                      if (closure_1_0 != null) {
                        tmp = closure_1_0();
                      }
                      return tmp;
                    },
                    onComplete() {
                      closure_0 = closure_1_1;
                      let obj = closure_2_0(paths[4]);
                      obj.resetAgeCheckStatus();
                      const obj2 = closure_2_1(paths[5]);
                      obj2.dispatch({ type: "SAFETY_HUB_EXPRESSIVE_MODAL_V2_VERIFICATION_SUBMITTED" });
                      const obj3 = closure_2_1(paths[5]);
                      obj3.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_START_POLL" });
                      const timerId = setTimeout(() => {
                        const obj = closure_2_0(closure_2_2[4]);
                        return obj.checkSuspendedUserAgeVerificationV2(closure_0);
                      }, closure_2_4);
                    }
                  };
                  return closure_3_6(closure_1_0, obj);
                };
              }), obj8, closure_1_5);
            }
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp23) {
          c3 = 3;
          throw tmp23;
        }
      }
    })();
  },
  close() {
    const obj = DispatcherDefault;
    obj.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_MODAL_CLOSE" });
  },
  success() {
    const obj = DispatcherDefault;
    obj.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_SUBMIT_SUCCESS" });
  },
  start_verification_check() {
    let obj = DispatcherDefault;
    obj.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_START_POLL" });
    const timerId = setTimeout(() => {
      const obj = SafetyHubActionCreators;
      return obj.checkSuspendedUserAgeVerification();
    }, AGE_CHECK_POLL_DELAY_MS);
  }
};
let result = size.fileFinishedImporting("modules/safety_hub/AutomatedUnderageAppealModalActionCreators.native.tsx");

export default obj;
