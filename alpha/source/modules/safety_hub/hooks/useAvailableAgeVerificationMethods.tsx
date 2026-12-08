// Module ID: 16675
// Function ID: 16676
// Name: useAvailableAgeVerificationMethods
// Dependencies: [32, 19, 8016, 8017, 2]
// Exports: useAvailableAgeVerificationMethods

// Module 16675 (useAvailableAgeVerificationMethods)
import AgeVerificationMethodsV2ActionCreators from "AgeVerificationMethodsV2ActionCreators" /* 8016 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const result = size.fileFinishedImporting("modules/safety_hub/hooks/useAvailableAgeVerificationMethods.tsx");

export function useAvailableAgeVerificationMethods() {
  let tmp2;
  let tmp = _slicedToArray(react.useState({ methods: null, loading: true }), 2);
  [tmp2, require] = tmp;
  const effect = react.useEffect(() => {
    let _true;
    let c0 = false;
    let obj = AgeVerificationMethodsV2ActionCreators;
    const ageVerificationMethodsV2 = obj.getAgeVerificationMethodsV2();
    const nextPromise = ageVerificationMethodsV2.then((methods) => {
      const obj = _true(closure_1_1[3]);
      return obj.getAvailableMethodsV2(methods.methods);
    });
    const nextPromise1 = nextPromise.then((methods) => {
      const tmp = c0;
      if (!tmp) {
        const obj = { methods, loading: false };
        require(obj);
      }
    });
    nextPromise1.catch(() => {
      const tmp = c0;
      if (!tmp) {
        require({ methods: null, loading: false });
      }
    });
    return () => {
      let c0 = true;
    };
  }, []);
  return tmp2;
}
