// Module ID: 6074
// Function ID: 6075
// Name: BillingPaymentGatewayActionCreators
// Dependencies: [5, 1071, 1082, 3, 1114, 6063, 6075, 572, 38, 6076, 6077, 1288, 5986, 5984, 2]
// Exports: confirmCardPaymentSource, confirmEPS, confirmPaymentElementSource, confirmPrzelewy24, createAdyenPaymentSourceToken, createAdyenPrepaidPaymentSource, createAdyenVaultablePaymentSource, createBraintreePaymentSource, createCardToken, createExpressCheckoutPaymentMethod, createPaymentSourceToken, createStripePaymentSource, paymentIntentSucceeded, submitElementsAndCreateStripePaymentMethod

// Module 6074 (BillingPaymentGatewayActionCreators)
import LoggerDefault from "Logger" /* 3 */;
import _modDef38 from "module_38" /* 38 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import intl2 from "intl" /* 1114 */;
import BillingSharedActionCreators from "BillingSharedActionCreators" /* 6063 */;
import react from "react" /* 6075 */;
import StripeUtilsAll from "StripeUtils" /* 6077 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import Constants_mod from "Constants" /* 1071 */;
import Constants_mod2 from "Constants" /* 1082 */;
import size from "module_2" /* 2 */;

let closure_5, closure_8, closure_9, paymentSourceType, postal_code, returnUrl;

let PaymentSourceTypes;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function dispatchPaymentElementsConfirmationError(error) {
  let captureException = arg1;
  if (arg1 === undefined) {
    captureException = true;
  }
  let selectedElementType = arg2;
  if (arg2 === undefined) {
    selectedElementType = null;
  }
  let defaultErrorMessage = arg3;
  if (arg3 === undefined) {
    const intl = intl2.intl;
    defaultErrorMessage = intl.string(intl2.t.khEaRI);
  }
  obj = BillingSharedActionCreators;
  return obj.failBillingConfirmation("payment_method_confirmation", error, { captureException, defaultErrorMessage, selectedElementType, tags: { flow: "payment_elements" } });
}
let obj = function _createCardToken() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    let closure_1 = value;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let token;
        let error;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let c3 = 0;
            let closure_2 = tmp;
            const obj10 = closure_0;
            closure_0 = undefined;
            token = undefined;
            error = undefined;
            if (null != closure_0) {
              if (null != closure_1) {
                const element = obj11.getElement(react.CardNumberElement);
                if (null == element) {
                  const obj6 = BillingSharedActionCreators;
                  throw obj6.failBillingConfirmation("payment_method_confirmation", "Unable to load card elements from Stripe");
                } else {
                  c4 = 1;
                  c5 = 1;
                  const obj8 = { value: obj10.createToken(element), done: false };
                  return obj8;
                }
              }
            }
            const obj7 = BillingSharedActionCreators;
            throw obj7.failBillingConfirmation("payment_method_confirmation", "Stripe or elements not loaded");
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          closure_0 = value;
          token = closure_0.token;
          error = closure_0.error;
          if (null != error) {
            const obj3 = closure_131_0(closure_131_3[5]);
            throw obj3.failBillingConfirmation("payment_method_confirmation", error);
          } else if (null == token) {
            const obj2 = closure_131_0(closure_131_3[5]);
            throw obj2.failBillingConfirmation("payment_method_confirmation", "token not available with successful stripe call");
          } else {
            c5 = 3;
            obj = { value: token.id, done: true };
            return obj;
          }
        }
      } catch (tmp21) {
        c5 = 3;
        throw tmp21;
      }
    }
  });
  return obj(...arguments);
};
obj = function _confirmEPS() {
  obj = _asyncToGenerator(async (arg0, bank, arg2, analyticsLocation) => {
    let closure_0 = arg0;
    let closure_2 = arg2;
    let c6 = 0;
    let c7 = 0;
    return (async (arg0, value, arg2, arg3) => {
      let c10;
      let c11;
      let c4;
      let c6;
      let c7;
      let c8;
      let c9;
      let name;
      let obj14;
      let obj16;
      let obj17;
      let obj8;
      if (line2 === 2) {
        line2 = 3;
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
          let closure_13;
          let paymentMethod;
          let error;
          line2 = 2;
          if (0 === line1) {
            if (arg0 === 1) {
              line2 = 3;
              throw value;
            } else if (arg0 === 2) {
              line2 = 3;
              return { value, done: true };
            } else {
              c5 = 0;
              let closure_4 = tmp;
              email = undefined;
              name = undefined;
              line1 = undefined;
              line2 = undefined;
              city = undefined;
              state = undefined;
              postal_code = undefined;
              country = undefined;
              billingAddressToken = undefined;
              closure_13 = undefined;
              paymentMethod = undefined;
              error = undefined;
              if (null == closure_0) {
                const obj12 = BillingSharedActionCreators;
                throw obj12.failBillingConfirmation("payment_method_confirmation", "Stripe not loaded");
              } else if (null == tmp59) {
                const obj11 = BillingSharedActionCreators;
                throw obj11.failBillingConfirmation("payment_method_confirmation", "Bank required for EPS");
              } else {
                ({ email: c4, name } = closure_2);
                ({ line1: c6, line2: c7, city: c8, state: c9, postalCode: c10, country: c11 } = closure_2);
                if (null == name) {
                  const obj10 = BillingSharedActionCreators;
                  throw obj10.failBillingConfirmation("payment_method_confirmation", "Name required for EPS");
                } else {
                  const obj7 = DispatcherDefault;
                  obj7.dispatch({ type: "BILLING_PAYMENT_SOURCE_CREATE_START" });
                  line1 = 1;
                  line2 = 1;
                  const obj6 = { value: obj8.validatePaymentSourceBillingAddress(closure_2), done: false };
                  obj8 = BillingSharedActionCreators;
                  return obj6;
                }
              }
            }
          } else if (1 === tmp4) {
            if (arg0 === 1) {
              line2 = 3;
              throw value;
            } else if (arg0 === 2) {
              line2 = 3;
              return { value, done: true };
            } else {
              billingAddressToken = value;
              const obj13 = { type: "eps", eps: obj14, billing_details: obj16 };
              obj16 = { address: obj17, name, email };
              obj17 = { line1, line2, city, state, postal_code, country };
              line1 = 2;
              line2 = 1;
              obj14 = { bank };
              const obj18 = { value: closure_0.createPaymentMethod(obj13), done: false };
              return obj18;
            }
          } else if (arg0 === 1) {
            line2 = 3;
            throw value;
          } else if (arg0 === 2) {
            line2 = 3;
            return { value, done: true };
          } else {
            closure_13 = value;
            paymentMethod = closure_13.paymentMethod;
            error = closure_13.error;
            if (null != error) {
              const obj3 = closure_133_0(closure_133_3[5]);
              throw obj3.failBillingConfirmation("payment_method_confirmation", error);
            } else if (null == paymentMethod) {
              const obj2 = closure_133_0(closure_133_3[5]);
              throw obj2.failBillingConfirmation("payment_method_confirmation", "paymentMethod not available with successful stripe call");
            } else {
              line2 = 3;
              const obj15 = closure_133_0(closure_133_3[5]);
              const obj20 = { billingAddressToken, analyticsLocation, bank };
              obj = { value: obj15.createPaymentSource(closure_133_6.STRIPE, paymentMethod.id, closure_2, obj20), done: true };
              return obj;
            }
          }
        } catch (tmp24) {
          line2 = 3;
          throw tmp24;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _confirmPrzelewy() {
  obj = _asyncToGenerator(async (arg0, arg1, arg2, analyticsLocation) => {
    let closure_0 = arg0;
    let p24Bank = arg1;
    let closure_2 = arg2;
    let c6 = 0;
    let c7 = 0;
    return (async (arg0, value, arg2, arg3) => {
      let c10;
      let c11;
      let c5;
      let c6;
      let c7;
      let c8;
      let c9;
      let obj13;
      let obj15;
      let obj16;
      let obj8;
      if (line2 === 2) {
        line2 = 3;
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
          let email;
          let closure_14;
          let paymentMethod;
          let error;
          line2 = 2;
          if (0 === line1) {
            if (arg0 === 1) {
              line2 = 3;
              throw value;
            } else if (arg0 === 2) {
              line2 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp;
              email = undefined;
              name = undefined;
              line1 = undefined;
              line2 = undefined;
              city = undefined;
              state = undefined;
              postal_code = undefined;
              country = undefined;
              billingAddressToken = undefined;
              p24Bank = undefined;
              closure_14 = undefined;
              paymentMethod = undefined;
              error = undefined;
              if (null == closure_0) {
                const obj11 = BillingSharedActionCreators;
                throw obj11.failBillingConfirmation("payment_method_confirmation", "Stripe not loaded");
              } else {
                email = tmp59.email;
                ({ name: c5, line1: c6, line2: c7, city: c8, state: c9, postalCode: c10, country: c11 } = closure_2);
                if (null == email) {
                  const obj10 = BillingSharedActionCreators;
                  throw obj10.failBillingConfirmation("payment_method_confirmation", "Email required for Przelewy24");
                } else {
                  const obj7 = DispatcherDefault;
                  obj7.dispatch({ type: "BILLING_PAYMENT_SOURCE_CREATE_START" });
                  line1 = 1;
                  line2 = 1;
                  const obj6 = { value: obj8.validatePaymentSourceBillingAddress(closure_2), done: false };
                  obj8 = BillingSharedActionCreators;
                  return obj6;
                }
              }
            }
          } else if (1 === tmp4) {
            if (arg0 === 1) {
              line2 = 3;
              throw value;
            } else if (arg0 === 2) {
              line2 = 3;
              return { value, done: true };
            } else {
              billingAddressToken = value;
              p24Bank = p24Bank.p24Bank;
              const obj12 = { type: "p24", p24: obj13, billing_details: obj15 };
              obj15 = { address: obj16, name, email };
              obj16 = { line1, line2, city, state, postal_code, country };
              line1 = 2;
              line2 = 1;
              obj13 = { bank: p24Bank };
              const obj17 = { value: closure_0.createPaymentMethod(obj12), done: false };
              return obj17;
            }
          } else if (arg0 === 1) {
            line2 = 3;
            throw value;
          } else if (arg0 === 2) {
            line2 = 3;
            return { value, done: true };
          } else {
            closure_14 = value;
            paymentMethod = closure_14.paymentMethod;
            error = closure_14.error;
            if (null != error) {
              const obj3 = closure_133_0(closure_133_3[5]);
              throw obj3.failBillingConfirmation("payment_method_confirmation", error);
            } else if (null == paymentMethod) {
              const obj2 = closure_133_0(closure_133_3[5]);
              throw obj2.failBillingConfirmation("payment_method_confirmation", "paymentMethod not available with successful stripe call");
            } else {
              line2 = 3;
              const obj14 = closure_133_0(closure_133_3[5]);
              const obj19 = { billingAddressToken, analyticsLocation, bank: p24Bank };
              obj = { value: obj14.createPaymentSource(closure_133_6.STRIPE, paymentMethod.id, closure_2, obj19), done: true };
              return obj;
            }
          }
        } catch (tmp22) {
          line2 = 3;
          throw tmp22;
        }
      }
    })();
  });
  return obj(...arguments);
};
function validateSetupIntentResponse(payment_method, error, created) {
  if (null != error) {
    throw created(error);
  } else if (null == payment_method) {
    throw created("SetupIntent not created");
  } else if (null == payment_method.payment_method) {
    throw created("setupIntent.payment_method not available with successful stripe call");
  } else {
    _modDef38(typeof payment_method.payment_method === "string", "setupIntent.payment_method expanded not supported");
    return { setupIntent: payment_method, error };
  }
}
function assertPaymentElementMounted(getElement, arg1) {
  if (null == getElement.getElement("payment")) {
    let tmp = arg1;
    if (arg1 === undefined) {
      tmp = null;
    }
    const intl = intl2.intl;
    const obj2 = { captureException: false, defaultErrorMessage: intl.string(intl2.t.khEaRI), selectedElementType: tmp, tags: { flow: "payment_elements" } };
    obj = BillingSharedActionCreators;
    const result = obj.failBillingConfirmation("payment_method_confirmation", "Payment Element unmounted before confirmation", obj2);
    const obj3 = DispatcherDefault;
    obj3.dispatch({ type: "NEW_PAYMENT_SOURCE_CLEAR_ERROR" });
    throw result;
  }
}
function submitElementsForPaymentElement() {
  return obj(...arguments);
}
obj = function _submitElementsForPaymentElement() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    let closure_1 = value;
    if (c5 === 2) {
      c5 = 3;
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
      try {
        let c1;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_3 = tmp4;
            value = tmp;
            c1 = undefined;
            let tmp24 = closure_1;
            if (closure_1 === undefined) {
              tmp24 = null;
            }
            c1 = tmp24;
            value = undefined;
            c4 = 1;
            c5 = 1;
            return { value: "format", done: true };
          }
        } else if (1 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else if (null == closure_0) {
            throw closure_131_12("Stripe Elements not loaded", true, c1);
          } else {
            c4 = 2;
            c5 = 1;
            const obj5 = { value: closure_0.submit(), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_131_11.info("Stripe Elements submit response: ", value);
          if (null != value.error) {
            closure_131_11.error("Stripe Elements submit error: ", value.error);
            throw closure_131_12(value.error, true, c1);
          } else {
            c5 = 3;
            obj = { value, done: true };
            return obj;
          }
        }
      } catch (tmp25) {
        c5 = 3;
        throw tmp25;
      }
    }
  });
  return obj(...arguments);
};
function createStripePaymentMethodWithElements() {
  return obj(...arguments);
}
obj = function _createStripePaymentMethodWithElements() {
  obj = _asyncToGenerator(async (arg0, elements) => {
    let closure_3;
    let closure_0 = arg0;
    let closure_2 = arg2;
    let c5 = 0;
    let c6 = 0;
    const iter = (async (arg0, value) => {
      if (c6 === 2) {
        c6 = 3;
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
          let c2;
          let tmp;
          let paymentMethod;
          let error;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp4;
              c2 = undefined;
              let tmp31 = closure_2;
              if (closure_2 === undefined) {
                tmp31 = null;
              }
              c2 = tmp31;
              tmp = undefined;
              paymentMethod = undefined;
              error = undefined;
              c5 = 1;
              c6 = 1;
              return { value: "format", done: true };
            }
          } else if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              c5 = 2;
              c6 = 1;
              const obj5 = { elements };
              const obj6 = { value: closure_0.createPaymentMethod(obj5), done: false };
              return obj6;
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            return { value, done: true };
          } else {
            tmp = value;
            paymentMethod = tmp.paymentMethod;
            error = tmp.error;
            if (null != error) {
              closure_132_11.error("Stripe createPaymentMethod error: ", error);
              throw closure_132_12(error, true, c2);
            } else if (null == paymentMethod) {
              const obj8 = { paymentMethod, error };
              closure_132_11.warn("Stripe createPaymentMethod failed to return payment method: ", obj8);
              throw closure_132_12("paymentMethod not available with successful stripe call", true, c2);
            } else {
              closure_132_20.hasCreatedPaymentMethod = true;
              c6 = 3;
              return { value: { paymentMethod, error }, done: true };
            }
          }
        } catch (tmp32) {
          c6 = 3;
          throw tmp32;
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _submitElementsAndCreateStripePaymentMethod() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let c3;
    let c4;
    let c5;
    let closure_2;
    let closure_0 = arg0;
    let closure_1 = arg1;
    if (null == closure_0) {
      throw dispatchPaymentElementsConfirmationError("Stripe not loaded", true);
    }
    if (null == closure_1) {
      throw dispatchPaymentElementsConfirmationError("Stripe Elements not loaded", true);
    }
    await submitElementsForPaymentElement(closure_1, constants.PAYMENT_REQUEST);
    const tmp = await closure_131_21(closure_0, closure_1, closure_131_10.PAYMENT_REQUEST);
    obj = { paymentMethod: tmp.paymentMethod, error: tmp.error };
    return obj;
  });
  return obj(...arguments);
};
obj = function _createExpressCheckoutPaymentMethod() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let c0;
    let c1;
    let c2;
    let obj5;
    let closure_0 = arg0;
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
      try {
        let analyticsLocation;
        let billingAddressToken;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp4;
            let closure_1 = tmp;
            c0 = undefined;
            c1 = undefined;
            analyticsLocation = undefined;
            ({ stripePaymentMethodId: c0, billingAddress: c1, analyticsLocation: c2 } = closure_0);
            billingAddressToken = undefined;
            c3 = 1;
            c4 = 1;
            return { value: "format", done: true };
          }
        } else if (1 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            c3 = 2;
            c4 = 1;
            const obj6 = { value: obj5.validatePaymentSourceBillingAddress(c1), done: false };
            obj5 = closure_130_0(closure_130_3[5]);
            return obj6;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          billingAddressToken = value;
          obj = closure_130_0(closure_130_3[5]);
          const obj8 = { billingAddressToken, analyticsLocation };
          c4 = 3;
          const obj9 = { value: obj.createPaymentSource(closure_130_6.STRIPE, c0, c1, obj8), done: true };
          return obj9;
        }
      } catch (tmp22) {
        c4 = 3;
        throw tmp22;
      }
    }
  });
  return obj(...arguments);
};
obj = function _confirmPaymentElementSource() {
  obj = _asyncToGenerator(async () => {
    let ref;
    let closure_0 = [...arguments];
    let c10 = 0;
    let c11 = 0;
    let c9 = 0;
    let iter = (async (arg0, value) => {
      let obj21;
      let tmp;
      function shouldRecreateSetupIntentForPaymentElement(error) {
        let tmp = null != error && "setup_intent_unexpected_state" === error.code && null != error.setup_intent;
        if (tmp) {
          tmp = "succeeded" === error.setup_intent.status || "canceled" === error.setup_intent.status;
          const tmp2 = "succeeded" === error.setup_intent.status || "canceled" === error.setup_intent.status;
        }
        return tmp;
      }
      if (c11 === 2) {
        c11 = 3;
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
          let c2;
          let c5;
          let closure_3;
          let obj19;
          let id;
          let closure_10;
          let current;
          let error;
          let client_secret;
          let setupIntent;
          let paymentMethod;
          let billing_details;
          c11 = 2;
          switch (c10) {
            case 0:
            {
              let c3;
              let c4;
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                return { value, done: true };
              } else {
                billingAddressToken = tmp;
                closure_0 = undefined;
                c2 = undefined;
                paymentSourceType = undefined;
                c5 = undefined;
                analyticsLocation = undefined;
                const iter2 = closure_0[Symbol.iterator]();
                closure_2 = closure_0;
                let closure_4;
                elements = iter2;
                let tmp106 = iter2 === undefined;
                closure_3 = tmp106;
                if (!closure_3) {
                  closure_4 = iter2.next();
                }
                closure_0 = closure_4;
                closure_4 = undefined;
                let iter = tmp171;
                if (!tmp106) {
                  elements = iter3;
                  closure_3 = tmp105;
                  tmp106 = tmp105;
                  iter = iter3;
                  if (iter2 !== undefined) {
                    closure_4 = iter3.next();
                    tmp106 = tmp105;
                    iter = iter3;
                  }
                }
                elements = closure_4;
                c9 = 0;
                closure_4 = undefined;
                if (!tmp106) {
                  elements = iter;
                  closure_3 = tmp110;
                  if (iter !== undefined) {
                    closure_4 = iter.next();
                  }
                }
                ({ billingAddress: c2, paymentSourceType: c3, lastConfirmedSetupIntentRef: c4, createSetupIntent: c5 } = closure_4);
                c9 = 0;
                closure_4 = undefined;
                let tmp112 = closure_3;
                if (!tmp112) {
                  closure_3 = tmp115;
                  tmp112 = tmp115;
                  if (!tmp112) {
                    closure_4 = elements.next();
                    tmp112 = tmp115;
                  }
                }
                analyticsLocation = closure_4;
                if (!tmp112) {
                  elements.return();
                }
                billingAddressToken = undefined;
                obj19 = undefined;
                id = undefined;
                closure_10 = undefined;
                current = undefined;
                error = undefined;
                client_secret = undefined;
                setupIntent = undefined;
                paymentMethod = undefined;
                billing_details = undefined;
                c10 = 3;
                c11 = 1;
                return { value: "format", done: true };
              }
              break;
            }
            case 1:
            {
              c9 = 0;
              closure_5 = closure_8;
              const tmp99 = closure_3;
              if (!tmp99) {
                elements.return();
              }
              throw closure_5;
            }
            case 2:
            {
              c9 = 0;
              closure_5 = closure_8;
              break;
            }
            case 3:
            {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                return { value, done: true };
              } else if (null == closure_0) {
                throw closure_135_12("Stripe not loaded", true);
              } else if (null == elements) {
                throw closure_135_12("Stripe Elements not loaded", true);
              } else {
                const obj20 = closure_135_1(closure_135_3[7]);
                obj20.dispatch({ type: "BILLING_PAYMENT_SOURCE_CREATE_START" });
                c10 = 4;
                c11 = 1;
                const obj5 = { value: obj21.validatePaymentSourceBillingAddress(c2), done: false };
                obj21 = closure_135_0(closure_135_3[5]);
                return obj5;
              }
              break;
            }
            case 4:
            {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                return { value, done: true };
              } else {
                billingAddressToken = value;
                closure_135_17(elements, paymentSourceType);
                if (paymentSourceType !== closure_135_10.PAYMENT_REQUEST) {
                  c10 = 5;
                  c11 = 1;
                  const obj7 = { value: closure_135_18(elements, paymentSourceType), done: false };
                  return obj7;
                } else {
                  id = null;
                  if (closure_135_25.has(paymentSourceType)) {
                    current = ref.current;
                    if (null != current) {
                      closure_10 = { setupIntent: current, error: "isArray" };
                      error = closure_10.error;
                      const obj8 = { setupIntent: current, error: "isArray" };
                      if (!shouldRecreateSetupIntentForPaymentElement(error)) {
                        setupIntent = closure_135_16(closure_10.setupIntent, closure_10.error, (error) => {
                          let selectedElementType = closure_1_3;
                          if (closure_1_3 === undefined) {
                            selectedElementType = null;
                          }
                          const intl = closure_0(closure_3[4]).intl;
                          const defaultErrorMessage = intl.string(closure_0(closure_3[4]).t.khEaRI);
                          obj = closure_0(closure_3[5]);
                          return obj.failBillingConfirmation("payment_method_confirmation", error, { captureException: true, defaultErrorMessage, selectedElementType, tags: { flow: "payment_elements" } });
                        }).setupIntent;
                        ref.current = setupIntent;
                        id = setupIntent.payment_method;
                        c11 = 3;
                        const obj25 = closure_135_0(closure_135_3[5]);
                        const obj9 = { billingAddressToken, analyticsLocation, pix: obj19 };
                        const obj10 = { value: obj25.createPaymentSource(closure_135_6.STRIPE, id, c2, obj9), done: true };
                        return obj10;
                      } else {
                        const obj11 = { code: error.code, setupIntentStatus: error.setup_intent.status, paymentSourceType };
                        closure_135_11.info("Recreating SetupIntent after confirmSetup error:", obj11);
                        c10 = 9;
                        c11 = 1;
                        const obj12 = { value: c5(), done: false };
                        return obj12;
                      }
                    } else {
                      const hasCreatedPaymentMethod = paymentSourceType === closure_135_10.CARD && closure_135_20.hasCreatedPaymentMethod;
                      if (hasCreatedPaymentMethod) {
                        c10 = 7;
                        c11 = 1;
                        const obj13 = { value: closure_135_21(closure_0, elements, paymentSourceType), done: false };
                        return obj13;
                      } else {
                        closure_135_17(elements, paymentSourceType);
                        c10 = 8;
                        c11 = 1;
                        const obj14 = { redirect: "if_required", elements };
                        const obj15 = { value: closure_0.confirmSetup(obj14), done: false };
                        return obj15;
                      }
                    }
                  } else {
                    closure_135_17(elements, paymentSourceType);
                    c10 = 6;
                    c11 = 1;
                    const obj16 = { value: closure_135_21(closure_0, elements, paymentSourceType), done: false };
                    return obj16;
                  }
                }
              }
              break;
            }
            case 5:
            {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                return { value, done: true };
              }
              break;
            }
            case 6:
            {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                return { value, done: true };
              } else {
                paymentMethod = value.paymentMethod;
                id = paymentMethod.id;
                if (paymentSourceType === closure_135_10.PIX) {
                  billing_details = paymentMethod.billing_details;
                  let tax_id;
                  if (billing_details != null) {
                    tax_id = billing_details.tax_id;
                  }
                  if (null != tax_id) {
                    if ("" !== billing_details.tax_id) {
                      obj19 = { taxId: billing_details.tax_id };
                    }
                  }
                  throw closure_135_12("Missing PIX tax_id from Payment Element", true, paymentSourceType);
                }
              }
              break;
            }
            case 7:
            {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                return { value, done: true };
              }
              break;
            }
            case 8:
            {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                return { value, done: true };
              } else {
                closure_10 = value;
              }
              break;
            }
            case 9:
            {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                return { value, done: true };
              } else {
                client_secret = value.client_secret;
                closure_135_17(elements, paymentSourceType);
                c10 = 10;
                c11 = 1;
                const obj26 = { value: closure_135_18(elements, paymentSourceType), done: false };
                return obj26;
              }
              break;
            }
            case 10:
            {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                return { value, done: true };
              } else {
                closure_135_17(elements, paymentSourceType);
                obj = { redirect: "if_required", clientSecret: client_secret, elements };
                c10 = 11;
                c11 = 1;
                const obj28 = { value: closure_0.confirmSetup(obj), done: false };
                return obj28;
              }
              break;
            }
            default:
            {
              if (arg0 === 1) {
                c11 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 3;
                return { value, done: true };
              } else {
                closure_10 = value;
              }
              break;
            }
          }
        } catch (tmp138) {
          closure_8 = tmp138;
          if (0 === c9) {
            c11 = 3;
            throw tmp138;
          } else if (1 === tmp140) {
            c10 = 1;
          } else {
            c10 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _confirmCardPaymentSource() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    let obj12;
    let obj17;
    let obj19;
    let obj8;
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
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
      let token;
      try {
        let analyticsLocation;
        let billingAddressToken;
        let payment_method;
        let client_secret;
        let billing_details;
        let closure_10;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            c0 = undefined;
            c1 = undefined;
            analyticsLocation = undefined;
            token = undefined;
            ({ stripe: c0, billingAddress: c1, analyticsLocation: c2, onCardConfirmed: c3, token: c4, confirmedPaymentMethodId: c5 } = closure_0);
            billingAddressToken = undefined;
            payment_method = undefined;
            client_secret = undefined;
            billing_details = undefined;
            closure_10 = undefined;
            c5 = 1;
            c6 = 1;
            return { value: "format", done: true };
          }
        } else if (1 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            if (null != c0) {
              if (null != token) {
                const obj11 = closure_130_1(closure_130_3[7]);
                obj11.dispatch({ type: "BILLING_PAYMENT_SOURCE_CREATE_START" });
                c5 = 2;
                c6 = 1;
                const obj7 = { value: obj12.validatePaymentSourceBillingAddress(c1), done: false };
                obj12 = closure_130_0(closure_130_3[5]);
                return obj7;
              }
            }
            const obj14 = closure_130_0(closure_130_3[5]);
            throw obj14.failBillingConfirmation("payment_method_confirmation", "Stripe or token not loaded");
          }
        } else {
          if (2 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj9 = { value, done: true };
              return obj9;
            } else {
              billingAddressToken = value;
              payment_method = c5;
              if (null == payment_method) {
                client_secret = null;
                token = 1;
                c5 = 5;
                c6 = 1;
                const obj10 = { value: obj8.createStripeSetupIntent(), done: false };
                obj8 = closure_130_0(closure_130_3[9]);
                return obj10;
              }
            }
          } else if (3 === c5) {
            token = 0;
            closure_11 = closure_3;
            const obj4 = closure_130_0(closure_130_3[5]);
            throw obj4.failBillingConfirmation("payment_method_confirmation", closure_11);
          } else if (4 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj13 = { value, done: true };
              return obj13;
            } else {
              closure_10 = value;
              payment_method = closure_130_16(closure_10.setupIntent, closure_10.error, (error) => {
                obj = closure_1_0(closure_1_3[5]);
                return obj.failBillingConfirmation("payment_method_confirmation", error);
              }).setupIntent.payment_method;
              tmp47(payment_method);
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            token = 0;
            c6 = 3;
            const obj15 = { value, done: true };
            return obj15;
          } else {
            client_secret = value.client_secret;
            token = 0;
            const obj18 = closure_130_2(closure_130_3[10]);
            billing_details = obj18.parseBillingAddressInfoToStripeBillingDetails(c1);
            const obj16 = { payment_method: obj17 };
            obj17 = { card: obj19, billing_details };
            obj19 = { token };
            c5 = 4;
            c6 = 1;
            obj = { value: c0.confirmCardSetup(client_secret, obj16), done: false };
            return obj;
          }
          const obj5 = closure_130_0(closure_130_3[5]);
          const obj20 = { billingAddressToken, analyticsLocation };
          c6 = 3;
          const obj21 = { value: obj5.createPaymentSource(closure_130_6.STRIPE, payment_method, c1, obj20), done: true };
          return obj21;
        }
      } catch (tmp47) {
        closure_3 = tmp47;
        if (0 === token) {
          c6 = 3;
          throw tmp47;
        } else {
          c5 = 3;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _createStripePaymentSource() {
  obj = _asyncToGenerator(async (arg0, arg1, arg2, analyticsLocation) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    let c6 = 0;
    let c7 = 0;
    return (async (arg0, value, arg2, arg3) => {
      let obj10;
      let obj12;
      let obj9;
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
          let name;
          let line1;
          let line2;
          let city;
          let state;
          let postalCode;
          let country;
          let closure_13;
          let paymentMethod;
          let error;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              c5 = 0;
              billingAddressToken = undefined;
              name = undefined;
              line1 = undefined;
              line2 = undefined;
              city = undefined;
              state = undefined;
              postalCode = undefined;
              country = undefined;
              type = undefined;
              closure_13 = undefined;
              paymentMethod = undefined;
              error = undefined;
              if (null == closure_0) {
                const obj11 = BillingSharedActionCreators;
                throw obj11.failBillingConfirmation("payment_method_confirmation", "Stripe not loaded");
              } else {
                c6 = 1;
                c7 = 1;
                const obj6 = { value: obj9.validatePaymentSourceBillingAddress(tmp65), done: false };
                obj9 = BillingSharedActionCreators;
                return obj6;
              }
            }
          } else if (1 === tmp4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              billingAddressToken = value;
              name = closure_1.name;
              line1 = closure_1.line1;
              line2 = closure_1.line2;
              city = closure_1.city;
              state = closure_1.state;
              postalCode = closure_1.postalCode;
              country = closure_1.country;
              type = closure_133_9.get(closure_2);
              closure_133_1(closure_133_3[8])(null != type, "unsupported payment method type");
              const obj8 = { type, billing_details: obj10 };
              obj10 = { address: obj12, name };
              c6 = 2;
              c7 = 1;
              obj12 = { line1, line2, city, state, postal_code: postalCode, country };
              const obj13 = { value: closure_0.createPaymentMethod(obj8), done: false };
              return obj13;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            return { value, done: true };
          } else {
            closure_13 = value;
            paymentMethod = closure_13.paymentMethod;
            error = closure_13.error;
            if (null != error) {
              const obj5 = closure_133_0(closure_133_3[5]);
              throw obj5.failBillingConfirmation("payment_method_confirmation", error);
            } else if (null == paymentMethod) {
              const obj4 = closure_133_0(closure_133_3[5]);
              throw obj4.failBillingConfirmation("payment_method_confirmation", "stripePaymentMethod not available with successful stripe call");
            } else {
              c7 = 3;
              obj = closure_133_0(closure_133_3[5]);
              const obj15 = { billingAddressToken, analyticsLocation };
              const obj16 = { value: obj.createPaymentSource(closure_133_6.STRIPE, paymentMethod.id, closure_1, obj15), done: true };
              return obj16;
            }
          }
        } catch (tmp28) {
          c7 = 3;
          throw tmp28;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _createAdyenPrepaidPaymentSource() {
  obj = _asyncToGenerator(async (arg0, arg1, analyticsLocation) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let c5 = 0;
    let c6 = 0;
    return (async (arg0, value, arg2) => {
      let obj3;
      if (c6 === 2) {
        c6 = 3;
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
          let obj7;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp4;
              billingAddressToken = undefined;
              obj7 = undefined;
              c5 = 1;
              c6 = 1;
              const obj5 = { value: obj3.validatePaymentSourceBillingAddress(closure_0), done: false };
              obj3 = BillingSharedActionCreators;
              return obj5;
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            return { value, done: true };
          } else {
            billingAddressToken = value;
            obj7 = { type: closure_132_8.get(closure_1) };
            const ADYEN = closure_132_6.ADYEN;
            const _JSON = JSON;
            c6 = 3;
            const obj8 = closure_132_0(closure_132_3[5]);
            const obj9 = { billingAddressToken, analyticsLocation };
            obj = { value: obj8.createPaymentSource(ADYEN, JSON.stringify(obj7), closure_0, obj9), done: true };
            return obj;
          }
        } catch (tmp10) {
          c6 = 3;
          throw tmp10;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _createAdyenVaultablePaymentSource() {
  obj = _asyncToGenerator(async (arg0, arg1, analyticsLocation, arg3) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let paymentMethod = arg3;
    let closure_4 = arg4;
    let c12 = 0;
    let c13 = 0;
    let c10 = 0;
    const iter = (async (arg0, value, arg2, arg3) => {
      let obj12;
      let obj9;
      function performRedirect(adyen_redirect_url) {
        window.open(adyen_redirect_url);
      }
      if (c13 === 2) {
        c13 = 3;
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
          let flag;
          let obj10;
          let adyen_redirect_url;
          c13 = 2;
          if (0 === c12) {
            if (arg0 === 1) {
              c13 = 3;
              throw value;
            } else if (arg0 === 2) {
              c13 = 3;
              return { value, done: true };
            } else {
              closure_9 = tmp;
              returnUrl = tmp4;
              flag = closure_4;
              if (closure_4 === undefined) {
                flag = false;
              }
              billingAddressToken = undefined;
              obj10 = undefined;
              value = undefined;
              returnUrl = undefined;
              adyen_redirect_url = undefined;
              c12 = 1;
              c13 = 1;
              return { value: "format", done: true };
            }
          } else if (1 === c12) {
            if (arg0 === 1) {
              c13 = 3;
              throw value;
            } else if (arg0 === 2) {
              c13 = 3;
              return { value, done: true };
            } else {
              c12 = 2;
              c13 = 1;
              const obj7 = { value: obj12.validatePaymentSourceBillingAddress(closure_0), done: false };
              obj12 = closure_137_0(closure_137_3[5]);
              return obj7;
            }
          } else if (2 === c12) {
            if (arg0 === 1) {
              c13 = 3;
              throw value;
            } else if (arg0 === 2) {
              c13 = 3;
              return { value, done: true };
            } else {
              billingAddressToken = value;
              obj10 = { type: closure_137_8.get(closure_1) };
              paymentMethod = undefined;
              if (paymentMethod != null) {
                paymentMethod = paymentMethod.paymentMethod;
              }
              billingAddressToken = paymentMethod;
              if (paymentMethod == null) {
                billingAddressToken = {};
              }
              const merged = Object.assign(billingAddressToken);
              c12 = 3;
              c13 = 1;
              const obj11 = { value: obj9.popupBridgeState(closure_1), done: false };
              obj9 = closure_137_0(closure_137_3[5]);
              return obj11;
            }
          } else if (3 === c12) {
            if (arg0 === 1) {
              c13 = 3;
              throw value;
            } else if (arg0 === 2) {
              c13 = 3;
              return { value, done: true };
            } else {
              c6 = value;
              const obj17 = closure_137_0(closure_137_3[11]);
              const aPIBaseURL = obj17.getAPIBaseURL();
              const BILLING_POPUP_BRIDGE_CALLBACK_REDIRECT_PREFIX = closure_137_5.BILLING_POPUP_BRIDGE_CALLBACK_REDIRECT_PREFIX;
              const tmp73 = closure_1;
              if (value == null) {
                c6 = "";
              }
              returnUrl = aPIBaseURL + BILLING_POPUP_BRIDGE_CALLBACK_REDIRECT_PREFIX(tmp73, c6, "success");
              c10 = 1;
              value = {};
              const ADYEN = closure_137_6.ADYEN;
              const _JSON = JSON;
              c12 = 5;
              c13 = 1;
              const obj14 = { billingAddressToken, analyticsLocation, returnUrl };
              const obj5 = closure_137_0(closure_137_3[5]);
              const obj15 = { value: obj5.createPaymentSource(ADYEN, JSON.stringify(obj10), closure_0, obj14, flag), done: false };
              return obj15;
            }
          } else if (4 === c12) {
            c10 = 0;
            let closure_10 = closure_11;
            if (closure_10.code !== closure_137_0(closure_137_3[12]).ErrorCodes.CONFIRMATION_REQUIRED) {
              throw closure_10;
            } else {
              adyen_redirect_url = closure_10.fields.adyen_redirect_url;
              if (null == adyen_redirect_url) {
                const obj4 = closure_137_0(closure_137_3[5]);
                throw obj4.failBillingConfirmation("payment_method_confirmation", "redirect url cannot be null on a redirect for adyen.");
              } else {
                performRedirect(adyen_redirect_url);
                c13 = 3;
                return { value: { redirectConfirmation: true }, done: true };
              }
            }
          } else if (arg0 === 1) {
            c13 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 0;
            c13 = 3;
            return { value, done: true };
          } else {
            value.paymentSource = value;
            value.redirectConfirmation = false;
            c10 = 0;
            c13 = 3;
            return { value, done: true };
          }
        } catch (tmp59) {
          closure_11 = tmp59;
          if (0 === c10) {
            c13 = 3;
            throw tmp59;
          } else {
            c12 = 4;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
function createStripePaymentSourceToken() {
  return obj(...arguments);
}
obj = function _createStripePaymentSourceToken() {
  obj = _asyncToGenerator(async (arg0) => {
    const user = arg0;
    let c4 = 0;
    let c5 = 0;
    return (async function(arg0, value) {
      let obj7;
      let obj8;
      let obj9;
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
          let billingAddress;
          let email;
          let name;
          let line1;
          let line2;
          let city;
          let state;
          let postalCode;
          let obj6;
          let closure_12;
          let paymentMethod;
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
              closure_3 = tmp4;
              closure_2 = tmp;
              billingAddress = undefined;
              email = undefined;
              name = undefined;
              line1 = undefined;
              line2 = undefined;
              city = undefined;
              state = undefined;
              postalCode = undefined;
              country = undefined;
              obj6 = undefined;
              closure_12 = undefined;
              paymentMethod = undefined;
              error = undefined;
              if (set.has(user.type)) {
                c5 = 3;
                return { value: null, done: true };
              } else {
                c4 = 1;
                c5 = 1;
                const obj4 = { value: obj9.getStripe(), done: false };
                obj9 = StripeUtilsAll;
                return obj4;
              }
            }
          } else if (1 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              country = value;
              if (null == country) {
                const self7 = this;
                const self8 = this;
                const billingError = new closure_131_0(closure_131_3[13]).BillingError("Stripe not loaded", closure_131_0(closure_131_3[13]).BillingError.ErrorCodes.UNKNOWN);
                throw billingError;
              } else {
                billingAddress = user.billingAddress;
                email = billingAddress.email;
                name = billingAddress.name;
                line1 = billingAddress.line1;
                line2 = billingAddress.line2;
                city = billingAddress.city;
                state = billingAddress.state;
                postalCode = billingAddress.postalCode;
                country = billingAddress.country;
                obj6 = { billing_details: obj7 };
                obj7 = { address: obj8, name };
                const type = user.type;
                obj8 = { line1, line2, city, state, postal_code: postalCode, country };
                if (closure_131_10.GIROPAY === type) {
                  obj6.type = "giropay";
                } else if (closure_131_10.SOFORT === type) {
                  obj6.type = "sofort";
                  const tmp63 = obj6;
                  if (country == null) {
                    country = "";
                  }
                  const obj10 = { country };
                  tmp63.sofort = obj10;
                  obj6.billing_details.email = email;
                } else if (closure_131_10.BANCONTACT === type) {
                  obj6.type = "bancontact";
                } else if (closure_131_10.IDEAL === type) {
                  obj6.type = "ideal";
                  const obj11 = { bank: user.bank };
                  obj6.ideal = obj11;
                } else if (closure_131_10.PRZELEWY24 === type) {
                  if (null == user.bank) {
                    const self5 = this;
                    const self6 = this;
                    const billingError1 = new closure_131_0(closure_131_3[13]).BillingError("p24 missing bank information", closure_131_0(closure_131_3[13]).BillingError.ErrorCodes.UNKNOWN_PAYMENT_SOURCE);
                    throw billingError1;
                  } else {
                    obj6.type = "p24";
                    const obj12 = { bank: user.bank };
                    obj6.p24 = obj12;
                    obj6.billing_details.email = user.email;
                  }
                } else if (closure_131_10.EPS === type) {
                  if (null == user.bank) {
                    const self3 = this;
                    const self4 = this;
                    const billingError2 = new closure_131_0(closure_131_3[13]).BillingError("EPS missing bank information", closure_131_0(closure_131_3[13]).BillingError.ErrorCodes.UNKNOWN_PAYMENT_SOURCE);
                    throw billingError2;
                  } else {
                    obj6.type = "eps";
                    const obj13 = { bank: user.bank };
                    obj6.eps = obj13;
                  }
                } else if (closure_131_10.PIX === type) {
                  obj6.type = "pix";
                  obj6.billing_details.email = user.email;
                  const pixMetadata = user.pixMetadata;
                  let taxId;
                  const billing_details = obj6.billing_details;
                  if (pixMetadata != null) {
                    taxId = pixMetadata.taxId;
                  }
                  billing_details.tax_id = taxId;
                }
                closure_131_1(closure_131_3[8])(null != obj6.type, "unsupported payment method type");
                c4 = 2;
                c5 = 1;
                const obj14 = { value: country.createPaymentMethod(obj6), done: false };
                return obj14;
              }
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            return { value, done: true };
          } else {
            closure_12 = value;
            paymentMethod = closure_12.paymentMethod;
            error = closure_12.error;
            if (null == error) {
              if (null != paymentMethod) {
                c5 = 3;
                return { value: paymentMethod.id, done: true };
              }
            }
            let code;
            const BillingError = closure_131_0(closure_131_3[13]).BillingError;
            if (error != null) {
              code = error.code;
            }
            let message;
            if (error != null) {
              message = error.message;
            }
            const _HermesInternal = HermesInternal;
            const combined = "Unable to create payment source token: code: " + code + " message: " + message;
            const self = this;
            const self2 = this;
            const billingError3 = new BillingError(combined, closure_131_0(closure_131_3[13]).BillingError.ErrorCodes.UNKNOWN);
            throw billingError3;
          }
        } catch (tmp88) {
          c5 = 3;
          throw tmp88;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _paymentIntentSucceeded() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj11;
    let obj8;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let clientSecret;
        let merchantAccountId;
        let closure_3;
        let closure_4;
        let paymentIntent;
        let error;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let c2 = 0;
            let closure_1 = tmp;
            closure_0 = undefined;
            clientSecret = undefined;
            merchantAccountId = undefined;
            closure_3 = undefined;
            closure_4 = undefined;
            paymentIntent = undefined;
            error = undefined;
            if (null == closure_0) {
              const obj13 = BillingSharedActionCreators;
              throw obj13.failBillingConfirmation("payment_confirmation", "payment intent id cannot be null.");
            } else {
              c3 = 1;
              c4 = 1;
              const obj7 = { value: obj11.fetchStripePaymentIntentInfo(tmp52), done: false };
              obj11 = StripeUtilsAll;
              return obj7;
            }
          }
        } else if (1 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            closure_0 = value;
            clientSecret = closure_0.clientSecret;
            merchantAccountId = closure_0.merchantAccountId;
            c3 = 2;
            c4 = 1;
            const obj10 = { value: obj8.getStripe(merchantAccountId), done: false };
            obj8 = closure_130_2(closure_130_3[10]);
            return obj10;
          }
        } else if (2 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj12 = { value, done: true };
            return obj12;
          } else {
            closure_3 = value;
            if (null == closure_3) {
              const obj6 = closure_130_0(closure_130_3[5]);
              throw obj6.failBillingConfirmation("payment_confirmation", "Stripe has not loaded.");
            } else {
              c3 = 3;
              c4 = 1;
              const obj14 = { value: closure_3.retrievePaymentIntent(clientSecret), done: false };
              return obj14;
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj15 = { value, done: true };
          return obj15;
        } else {
          closure_4 = value;
          paymentIntent = closure_4.paymentIntent;
          error = closure_4.error;
          if (null != error) {
            const obj3 = closure_130_0(closure_130_3[5]);
            throw obj3.failBillingConfirmation("payment_confirmation", error);
          } else if (null == paymentIntent) {
            const obj2 = closure_130_0(closure_130_3[5]);
            throw obj2.failBillingConfirmation("payment_confirmation", "paymentIntent not available with successful stripe call");
          } else if (null != paymentIntent.last_payment_error) {
            const _HermesInternal = HermesInternal;
            obj = closure_130_0(closure_130_3[5]);
            throw obj.failBillingConfirmation("payment_confirmation", "unable to retrieve payment intent " + paymentIntent.last_payment_error);
          } else {
            c4 = 3;
            return { value: true, done: true };
          }
        }
      } catch (tmp41) {
        c4 = 3;
        throw tmp41;
      }
    }
  });
  return obj(...arguments);
};
let Constants = Constants_mod2;
({ Endpoints: hasOwnProperty, PaymentGateways: metroRequire, VAULTABLE_PAYMENT_SOURCES: metroImportDefault } = Constants);
Constants = Constants_mod2;
({ ADYEN_PAYMENT_SOURCES: metroImportAll, STRIPE_PAYMENT_SOURCES: c9, PaymentSourceTypes } = Constants);
const tmp4 = new LoggerDefault("BillingPaymentGatewayActionCreators.tsx");
let closure_11 = tmp4;
let closure_20 = { hasCreatedPaymentMethod: false };
const items = [, ];
({ CARD: arr[0], PAYMENT_REQUEST: arr[1] } = PaymentSourceTypes);
const set = new Set(items);
let result = size.fileFinishedImporting("modules/billing/actions/BillingPaymentGatewayActionCreators.tsx");

export function createAdyenPaymentSourceToken(type) {
  let json = null;
  if (!metroImportDefault.has(type.type)) {
    const _JSON = JSON;
    let value = metroImportAll.get(type.type);
    if (value == null) {
      value = null;
    }
    obj = { type: value };
    json = stringify(obj);
  }
  return json;
}
export { dispatchPaymentElementsConfirmationError };
export function createCardToken() {
  return obj(...arguments);
}
export function confirmEPS() {
  return obj(...arguments);
}
export function confirmPrzelewy24() {
  return obj(...arguments);
}
export { submitElementsForPaymentElement };
export function submitElementsAndCreateStripePaymentMethod() {
  return obj(...arguments);
}
export function createExpressCheckoutPaymentMethod() {
  return obj(...arguments);
}
export function confirmPaymentElementSource() {
  return obj(...arguments);
}
export function confirmCardPaymentSource() {
  return obj(...arguments);
}
export function createBraintreePaymentSource(id, c1, analyticsLocation) {
  obj = BillingSharedActionCreators;
  const obj2 = { analyticsLocation };
  return obj.createPaymentSource(metroRequire.BRAINTREE, id, c1, obj2);
}
export function createStripePaymentSource() {
  return obj(...arguments);
}
export function createAdyenPrepaidPaymentSource() {
  return obj(...arguments);
}
export function createAdyenVaultablePaymentSource() {
  return obj(...arguments);
}
export { createStripePaymentSourceToken };
export function createPaymentSourceToken(paymentSource) {
  let tmp = null;
  obj = metroImportDefault;
  if (!metroImportDefault.has(paymentSource.type)) {
    let tmp3;
    const obj2 = metroImportAll;
    if (metroImportAll.has(paymentSource.type)) {
      let json = null;
      if (!obj.has(paymentSource.type)) {
        const _JSON = JSON;
        let value = obj2.get(paymentSource.type);
        if (value == null) {
          value = null;
        }
        const obj3 = { type: value };
        json = stringify(obj3);
      }
      tmp3 = json;
    } else {
      tmp3 = createStripePaymentSourceToken(paymentSource);
    }
    tmp = tmp3;
  }
  return tmp;
}
export function paymentIntentSucceeded() {
  return obj(...arguments);
}
