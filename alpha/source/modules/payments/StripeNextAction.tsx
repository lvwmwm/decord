// Module ID: 9560
// Function ID: 9561
// Name: StripeNextAction
// Dependencies: [5, 9559, 5995, 2]
// Exports: reopenStripeNextAction

// Module 9560 (StripeNextAction)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let clientSecret, closure_2, closure_3, closure_4;

function handleStripeNextAction() {
  return obj(...arguments);
}
let obj = function _handleStripeNextAction() {
  obj = _asyncToGenerator(async (clientSecret, arg1) => {
    let closure_1 = arg1;
    let c4 = 0;
    let c5 = 0;
    const iter = (async function(arg0, value) {
      let c0;
      let c1;
      let obj5;
      function openNextActionInstructions(c1) {
        if (null == c1) {
          const self = this;
          if (typeof closure_1_3 === "function") {
            const self2 = this;
            const self3 = this;
            const tmp5 = new c1("Stripe next action context has no client secret or instructions url", tmp3, c1);
            tmp5.name = "NextActionInstructionsMissing";
            throw tmp5;
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        } else {
          const _window = window;
          window.open(c1);
        }
      }
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let error;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              clientSecret = undefined;
              c1 = undefined;
              ({ client_secret: c0, instructions_url: c1 } = closure_0);
              closure_2 = closure_1;
              closure_3 = undefined;
              error = undefined;
              c4 = 1;
              c5 = 1;
              return { value: "format", done: null };
            }
          } else {
            if (1 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                return { value, done: true };
              } else if (null != clientSecret) {
                c4 = 2;
                c5 = 1;
                const obj6 = { value: obj5.getLoadedStripe(closure_2), done: false };
                obj5 = closure_131_0(closure_131_1[1]);
                return obj6;
              } else {
                openNextActionInstructions(c1);
              }
            } else if (2 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                return { value, done: true };
              } else {
                closure_3 = value;
                c4 = 3;
                c5 = 1;
                const obj8 = { clientSecret };
                const obj9 = { value: closure_3.handleNextAction(obj8), done: false };
                return obj9;
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              let tmp5 = closure_2;
              error = value.error;
              if (null != error) {
                let self = this;
                throw new closure_131_5(error.message);
              }
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp21) {
          c5 = 3;
          throw tmp21;
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _reopenStripeNextAction() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let client_secret = arg0;
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async function(arg0, value) {
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              closure_2 = tmp4;
              c5 = 1;
              if (null == client_secret.client_secret) {
                const self = this;
                throw new NextActionClientSecretMissingError();
              } else {
                c6 = 2;
                c7 = 1;
                const obj4 = { value: handleStripeNextAction(tmp13, tmp14), done: false };
                return obj4;
              }
            }
          } else {
            if (1 === c6) {
              c5 = 0;
              client_secret = closure_4;
              const ClientBillingError = closure_131_0(closure_131_1[2]).ClientBillingError;
              ClientBillingError.report({ site: "order_signing_reopen_next_action" }, client_secret);
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              return { value, done: true };
            } else {
              c5 = 0;
            }
            c7 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp17) {
          closure_4 = tmp17;
          if (0 === c5) {
            c7 = 3;
            throw tmp17;
          } else {
            c6 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
class NextActionInstructionsMissingError extends Error {
  constructor() {
    const tmp2 = new tmp("Stripe next action context has no client secret or instructions url", new.target);
    tmp2.name = "NextActionInstructionsMissing";
    return tmp2;
  }
}
class NextActionClientSecretMissingError extends Error {
  constructor() {
    const tmp2 = new tmp("Stripe next action context has no client secret", new.target);
    tmp2.name = "NextActionClientSecretMissing";
    return tmp2;
  }
}
class StripeNextActionFailedError extends Error {
  constructor(arg0) {
    const tmp2 = new tmp(concat(arg0), concat);
    tmp2.name = "StripeNextActionFailed";
    return tmp2;
  }
}
const result = size.fileFinishedImporting("modules/payments/StripeNextAction.tsx");

export { handleStripeNextAction };
export function reopenStripeNextAction() {
  return obj(...arguments);
}
