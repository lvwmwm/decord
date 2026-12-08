// Module ID: 12474
// Function ID: 12475
// Name: useAgeVerificationMethods
// Dependencies: [5, 32, 19, 5845, 5846, 504, 8034, 5847, 8019, 5947, 5952, 12475, 7983, 1113, 2]
// Exports: default

// Module 12474 (useAgeVerificationMethods)
import intl3 from "intl" /* 1113 */;
import MonitoringAgentDefault from "MonitoringAgent" /* 5947 */;
import MetricEvents from "MetricEvents" /* 5952 */;
import AgeVerificationURLActionCreators from "AgeVerificationURLActionCreators" /* 7983 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import AgeVerificationStore from "AgeVerificationStore" /* 5845 */;
import AgeVerificationConstants from "AgeVerificationConstants" /* 5846 */;
import size from "module_2" /* 2 */;

let c1, c2, id;

let metroImportAll;
let metroImportDefault;
let react = react_mod;
({ VERIFICATION_METHOD_TITLE_MAP: metroImportDefault, VerificationMethod: metroImportAll } = AgeVerificationConstants);
let result = size.fileFinishedImporting("modules/age_assurance/hooks/useAgeVerificationMethods.tsx");

export default function useAgeVerificationMethods(onGoogleWalletSelect) {
  let classificationId;
  let closure_5;
  let onClose;
  onGoogleWalletSelect = onGoogleWalletSelect.onGoogleWalletSelect;
  let rateLimited;
  let first;
  react = undefined;
  ({ onClose, classificationId } = onGoogleWalletSelect);
  let obj = onGoogleWalletSelect(rateLimited[5]);
  let items = [AgeVerificationStore];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => ({ methods: AgeVerificationStore.methods, loading: AgeVerificationStore.loading }));
  const methods = stateFromStoresObject.methods;
  const loading = stateFromStoresObject.loading;
  let obj2 = onGoogleWalletSelect(rateLimited[6]);
  let obj3 = { onComplete: onClose, entryPoint: onGoogleWalletSelect(rateLimited[7]).AgeVerificationModalEntryPoint.EXPRESSIVE_GET_STARTED, shouldShowExpressiveModal: true, classificationId };
  const initiateAgeVerification1 = obj2.useInitiateAgeVerification(obj3);
  rateLimited = initiateAgeVerification1.rateLimited;
  const initiateAgeVerification = initiateAgeVerification1.initiateAgeVerification;
  let tmp3 = first(react.useState(false), 2);
  first = tmp3[0];
  react = tmp3[1];
  const effect = react.useEffect(() => {
    let c0 = false;
    let obj = onGoogleWalletSelect(rateLimited[8]);
    let result = obj.checkGoogleWalletAvailable();
    result.then((result) => {
      let items;
      const tmp = c0;
      if (!tmp) {
        const obj = { name: MetricEvents.MetricEvents.GOOGLE_WALLET_AVAILABILITY_CHECK, tags: items };
        const increment = MonitoringAgentDefault.increment;
        MonitoringAgentDefault;
        const _HermesInternal = HermesInternal;
        items = ["available:" + result];
        increment(obj);
        const tmp6 = require;
        const tmp9 = closure_5;
        if (result) {
          const tmp6Result = tmp6(12475);
          result = tmp6Result.isGoogleWalletEnabled("age_verification_methods");
        }
        tmp9(result);
      }
    });
    return () => {
      c0 = true;
    };
  }, []);
  const items1 = [methods];
  const effect1 = react.useEffect(() => {
    if (null == methods) {
      const obj = AgeVerificationURLActionCreators;
      const ageVerificationMethods = obj.getAgeVerificationMethods();
    }
  }, items1);
  const items2 = [methods, first, onGoogleWalletSelect, initiateAgeVerification, rateLimited];
  let obj4 = {
    ageVerificationMethods: react.useMemo(() => {
      let disabled;
      let intl;
      let intl2;
      let found1;
      const arr = methods;
      if (methods != null) {
        const found = arr.filter((item) => item !== constants.GOOGLE_WALLET);
        const mapped = found.map((id) => {
          let description;
          let intl;
          let intl2;
          let title;
          if (null == closure_1_7[id]) {
            return null;
          } else {
            let obj = {
              id,
              title: intl.string(title),
              description: intl2.string(description),
              onClick() {
                  return closure_1(...arguments);
                },
              disabled
            };
            const tmp2 = onGoogleWalletSelect;
            ({ title, description } = closure_1_7[id]);
            intl = onGoogleWalletSelect(disabled[13]).intl;
            intl2 = onGoogleWalletSelect(disabled[13]).intl;
            const tmp4 = initiateAgeVerification;
            let closure_1 = initiateAgeVerification(function*(arg0, value) {
              let closure_0;
              id = arg0;
              if (c1 === 2) {
                c1 = 3;
                throw new TypeError("Generator functions may not be called on executing generators");
              } else if (tmp2 === 3) {
                if (arg0 === 1) {
                  throw value;
                } else if (arg0 === 2) {
                  const obj2 = { value, done: true };
                  return obj2;
                } else {
                  return { value: "JSON", done: null };
                }
              } else {
                try {
                  c1 = 2;
                  if (0 === c2) {
                    if (arg0 === 1) {
                      c1 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c1 = 3;
                      const obj3 = { value, done: true };
                      return obj3;
                    } else {
                      const tmp11 = id(disabled[7]);
                      const trackAgeVerificationModalClicked = tmp11.trackAgeVerificationModalClicked;
                      const result = trackAgeVerificationModalClicked(id, id(disabled[7]).AgeVerificationModalVersion.EXPRESSIVE_PRIMARY, id(disabled[7]).AgeVerificationModalCta.METHOD_SELECT, id);
                      c2 = 1;
                      c1 = 1;
                      const obj4 = { value: closure_1_3(id), done: false };
                      return obj4;
                    }
                  } else if (arg0 === 1) {
                    c1 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c1 = 3;
                    const obj = { value, done: true };
                    return obj;
                  } else {
                    c1 = 3;
                    return { value: "JSON", done: null };
                  }
                } catch (tmp4) {
                  c1 = 3;
                  throw tmp4;
                }
              }
            });
            return obj;
          }
        });
        found1 = mapped.filter((item) => null != item);
      }
      if (found1 == null) {
        found1 = [];
      }
      let tmp2 = first;
      if (tmp2) {
        if (null != onGoogleWalletSelect) {
          let tmp4 = metroImportDefault;
          if (null != metroImportDefault[metroImportAll.GOOGLE_WALLET]) {
            let obj = {
              id: tmp5.GOOGLE_WALLET,
              title: intl.string(tmp6.title),
              description: intl2.string(tmp6.description),
              disabled: false,
              onClick(modalSessionId) {
                      const obj = methods(rateLimited[9]);
                      const obj2 = { name: onGoogleWalletSelect(rateLimited[10]).MetricEvents.GOOGLE_WALLET_METHOD_SELECTED };
                      obj.increment(obj2);
                      const trackAgeVerificationModalClicked = onGoogleWalletSelect(rateLimited[7]).trackAgeVerificationModalClicked;
                      onGoogleWalletSelect(rateLimited[7]);
                      const result = trackAgeVerificationModalClicked(modalSessionId, onGoogleWalletSelect(rateLimited[7]).AgeVerificationModalVersion.EXPRESSIVE_PRIMARY, onGoogleWalletSelect(rateLimited[7]).AgeVerificationModalCta.METHOD_SELECT, constants.GOOGLE_WALLET);
                      closure_1_0();
                    }
            };
            intl = intl3.intl;
            intl2 = intl3.intl;
            const items = [];
            items[HermesBuiltin.arraySpread(items, found1, 0)] = obj;
            return items;
          }
        }
      }
      return found1;
    }, items2),
    loading
  };
  return obj4;
};
