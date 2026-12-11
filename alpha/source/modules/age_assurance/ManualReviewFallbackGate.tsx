// Module ID: 8064
// Function ID: 8065
// Name: ManualReviewFallbackGate
// Dependencies: [5, 8065, 8071, 8072, 2]
// Exports: shouldShowManualReviewFallback

// Module 8064 (ManualReviewFallbackGate)
import ManualAgeAssuranceFallbackExperiment from "ManualAgeAssuranceFallbackExperiment" /* 8065 */;
import AgeVerificationMethodsV2ActionCreators from "AgeVerificationMethodsV2ActionCreators" /* 8071 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c3, c4;

let cleanupPromise = null;
const result = size.fileFinishedImporting("modules/age_assurance/ManualReviewFallbackGate.tsx");

export function shouldShowManualReviewFallback(AUTOMATED_UNDERAGE_APPEALS) {
  let resolved;
  let obj = ManualAgeAssuranceFallbackExperiment;
  if (obj.isManualAgeAssuranceFallbackEnabled(AUTOMATED_UNDERAGE_APPEALS)) {
    const tmp3 = cleanupPromise;
    const tmp4 = null;
    if (null == cleanupPromise) {
      let tmp5 = _asyncToGenerator;
      const promise = (async (arg0, value) => {
        let obj3;
        let obj6;
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let c2;
          try {
            let closure_0;
            c4 = 2;
            if (0 === c3) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                let closure_1 = tmp;
                closure_0 = undefined;
                c2 = 1;
                c3 = 2;
                c4 = 1;
                const obj5 = { value: obj6.getAgeVerificationMethodsV2(), done: false };
                obj6 = AgeVerificationMethodsV2ActionCreators;
                return obj5;
              }
            } else if (1 === c3) {
              c2 = 0;
              c4 = 3;
              return { value: false, done: true };
            } else {
              let tmp5;
              if (2 === c3) {
                if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c2 = 0;
                  c4 = 3;
                  const obj7 = { value, done: true };
                  return obj7;
                } else {
                  closure_0 = value;
                  tmp5 = null == closure_0.outageBannerMessage;
                  if (tmp5) {
                    c3 = 3;
                    c4 = 1;
                    const obj8 = { value: obj3.getAvailableMethodsV2(closure_0.methods), done: false };
                    obj3 = closure_129_0(closure_129_1[3]);
                    return obj8;
                  }
                }
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c4 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                tmp5 = 0 === value.length;
              }
              c2 = 0;
              c4 = 3;
              const obj9 = { value: tmp5, done: true };
              return obj9;
            }
          } catch (tmp13) {
            if (0 === c2) {
              c4 = 3;
              throw tmp13;
            } else {
              c3 = 1;
            }
          }
        }
      })();
      cleanupPromise = promise.finally(() => {
        c3 = null;
      });
    }
    resolved = cleanupPromise;
  } else {
    const tmp = globalThis;
    resolved = Promise.resolve(false);
  }
  return resolved;
}
