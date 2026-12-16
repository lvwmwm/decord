// Module ID: 6077
// Function ID: 6078
// Name: StripeUtils
// Dependencies: [5, 32, 2197, 1071, 3, 6078, 1245, 6079, 1288, 504, 2]
// Exports: authenticatePaymentIntentForPaymentId, getStripeClientMode, getStripeElementLocale, parseBillingAddressInfoToStripeBillingDetails, parseStripePaymentMethod, useStripeLocale, validateExpiry

// Module 6077 (StripeUtils)
import LoggerDefault from "Logger" /* 3 */;
import get_initialized from "get initialized" /* 504 */;
import SentryUtilsDefault from "SentryUtils" /* 1245 */;
import StripePaymentSettings from "StripePaymentSettings" /* 6078 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import LocaleStore from "LocaleStore" /* 2197 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_2, error, locale;

let metroImportDefault;
let metroRequire;
function resolveStripePublishableKey(payment_gateway_merchant_account_id) {
  let obj3;
  let tmp = null;
  if (null != payment_gateway_merchant_account_id) {
    let tmp4;
    const KEYS_BY_MERCHANT_ACCOUNT_ID = StripePaymentSettings.StripePaymentSettings.KEYS_BY_MERCHANT_ACCOUNT_ID;
    if (KEYS_BY_MERCHANT_ACCOUNT_ID != null) {
      tmp4 = KEYS_BY_MERCHANT_ACCOUNT_ID[payment_gateway_merchant_account_id];
    }
    tmp = tmp4;
  }
  if (typeof payment_gateway_merchant_account_id === "string") {
    if ("" !== payment_gateway_merchant_account_id) {
      if (typeof tmp !== "string") {
        const obj4 = set;
        if (!set.has(payment_gateway_merchant_account_id)) {
          obj4.add(payment_gateway_merchant_account_id);
          try {
            const obj2 = { tags: obj3 };
            const _window = window;
            obj3 = { app_context: "billing", billing_context: "stripe_publishable_key", payment_gateway_merchant_account_id, build_environment: window.GLOBAL_ENV.PROJECT_ENV };
            obj = SentryUtilsDefault;
            obj.captureMessage("Stripe publishable key missing for merchant account", obj2, "warning");
          } catch (err) {
          }
        }
      }
    }
  }
  if (typeof tmp !== "string") {
    let str3 = metroImportDefault.STRIPE.KEY;
    if (str3 == null) {
      str3 = "";
    }
    tmp = str3;
  }
  return tmp;
}
function getStripe(payment_gateway_merchant_account_id) {
  const tmp = resolveStripePublishableKey(payment_gateway_merchant_account_id);
  _require = tmp;
  obj = map;
  let value = map.get(tmp);
  if (null != value) {
    return value;
  } else {
    const tmp3 = _require;
    const tmp4 = dependencyMap;
    let obj2 = require("module_6079");
    let closure_1 = obj2.loadStripe(tmp);
    const tmp6 = (async (arg0, value) => {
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
        let c3;
        try {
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
              value = tmp;
              closure_0 = tmp4;
              c3 = 1;
              c4 = 2;
              c5 = 1;
              const obj4 = { value, done: false };
              return obj4;
            }
          } else if (1 === c4) {
            c3 = 0;
            closure_0 = closure_2;
            set.delete(closure_129_0);
            throw closure_0;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            c3 = 0;
            c5 = 3;
            obj = { value, done: true };
            return obj;
          }
        } catch (tmp13) {
          closure_2 = tmp13;
          if (0 === c3) {
            c5 = 3;
            throw tmp13;
          } else {
            c4 = 1;
          }
        }
      }
    })();
    const result = obj.set(tmp, tmp6);
    return tmp6;
  }
}
function fetchStripePaymentIntentInfo() {
  return obj(...arguments);
}
let obj = function _fetchStripePaymentIntentInfo() {
  obj = _asyncToGenerator(async (arg0) => {
    let c4;
    let c5;
    let closure_3;
    let merchantAccountId;
    let paymentMethodId;
    let closure_0 = arg0;
    const HTTP = require("HTTPUtils").HTTP;
    const obj4 = { url: metroRequire.BILLING_STRIPE_PAYMENT_INTENTS(closure_0), oldFormErrors: true, rejectWithError: true };
    const get = HTTP.get;
    await get(obj4);
    const body = arg1.body;
    const obj7 = { clientSecret: body.stripe_payment_intent_client_secret, paymentMethodId, merchantAccountId };
    const stripe_payment_intent_payment_method_id = body.stripe_payment_intent_payment_method_id;
    paymentMethodId = stripe_payment_intent_payment_method_id;
    if (stripe_payment_intent_payment_method_id == null) {
      paymentMethodId = null;
    }
    const payment_gateway_merchant_account_id = body.payment_gateway_merchant_account_id;
    merchantAccountId = payment_gateway_merchant_account_id;
    if (payment_gateway_merchant_account_id == null) {
      merchantAccountId = null;
    }
    return obj7;
  });
  return obj(...arguments);
};
obj = function _authenticatePaymentIntentForPaymentId() {
  obj = _asyncToGenerator(async (paymentId) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj21;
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
          let clientSecret;
          let merchantAccountId;
          let closure_4;
          let closure_5;
          let paymentIntent;
          let closure_8;
          let obj22;
          let last_payment_error;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              closure_1 = undefined;
              clientSecret = undefined;
              merchantAccountId = undefined;
              closure_4 = undefined;
              closure_5 = undefined;
              paymentIntent = undefined;
              closure_8 = undefined;
              obj22 = undefined;
              error = undefined;
              last_payment_error = undefined;
              c4 = 1;
              c5 = 2;
              c6 = 1;
              const obj4 = { value: fetchStripePaymentIntentInfo(paymentId), done: false };
              return obj4;
            }
          } else if (1 === c5) {
            c4 = 0;
            c6 = 3;
            return { value: { error }, done: true };
          } else if (2 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              return { value, done: true };
            } else {
              closure_1 = value;
              clientSecret = closure_1.clientSecret;
              merchantAccountId = closure_1.merchantAccountId;
              if (closure_130_16.isStripeInstanceLockedByAnotherPayment(paymentId)) {
                c5 = 4;
                c6 = 1;
                const obj8 = { value: obj21.loadStripe(closure_130_11(merchantAccountId)), done: false };
                obj21 = closure_130_0(closure_130_2[7]);
                return obj8;
              } else {
                c5 = 3;
                c6 = 1;
                const obj9 = { value: closure_130_13(merchantAccountId), done: false };
                return obj9;
              }
            }
          } else {
            if (3 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                c6 = 3;
                return { value, done: true };
              }
            } else if (4 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                c6 = 3;
                return { value, done: true };
              }
            } else if (5 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                c6 = 3;
                return { value, done: true };
              } else {
                closure_5 = value;
                error = closure_5.error;
                paymentIntent = closure_5.paymentIntent;
                if (null != error) {
                  c4 = 0;
                  c6 = 3;
                  return { value: { error }, done: true };
                } else if (null == paymentIntent) {
                  c4 = 0;
                  c6 = 3;
                  return { value: { error: "payment intent does not exist" }, done: true };
                } else {
                  closure_8 = {};
                  const tmp32 = paymentIntent.status === closure_130_12.REQUIRES_PAYMENT_METHOD && null != paymentIntent.last_payment_error && null != paymentIntent.last_payment_error.payment_method;
                  if (tmp32) {
                    closure_8.payment_method = paymentIntent.last_payment_error.payment_method.id;
                  }
                  const status = paymentIntent.status;
                  if (closure_130_12.REQUIRES_PAYMENT_METHOD !== status) {
                    if (closure_130_12.REQUIRES_CONFIRMATION !== status) {
                      if (closure_130_12.REQUIRES_ACTION !== status) {
                        if (closure_130_12.SUCCEEDED !== status) {
                          if (closure_130_12.PROCESSING !== status) {
                            if (closure_130_12.CANCELED === status) {
                              let combined;
                              last_payment_error = paymentIntent.last_payment_error;
                              if (null != last_payment_error) {
                                combined = last_payment_error;
                              } else {
                                const _HermesInternal2 = HermesInternal;
                                combined = "Invalid Payment Intent status: " + paymentIntent.status;
                              }
                              c4 = 0;
                              c6 = 3;
                              return { value: { error: combined }, done: true };
                            } else {
                              const _HermesInternal = HermesInternal;
                              c4 = 0;
                              c6 = 3;
                              const obj19 = { value: { error: "Invalid Payment Intent status: " + paymentIntent.status }, done: true };
                              return obj19;
                            }
                          }
                        }
                        c4 = 0;
                        c6 = 3;
                        return { value: {}, done: true };
                      }
                    }
                  }
                  obj22 = { paymentId, startedAt: Date.now() };
                  const _Date = Date;
                  if (null == closure_130_16.getPendingPaymentChallenge()) {
                    const result = closure_130_16.setPendingPaymentChallenge(obj22);
                  }
                  c4 = 2;
                  c5 = 7;
                  c6 = 1;
                  const obj23 = { value: closure_4.confirmCardPayment(clientSecret, closure_8), done: false };
                  return obj23;
                }
              }
            } else if (6 === c5) {
              c4 = 1;
              const tmp23 = error;
              if (closure_130_16.getPendingPaymentChallenge() === obj22) {
                const result1 = closure_130_16.setPendingPaymentChallenge(null);
              }
              throw tmp23;
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 1;
              if (closure_130_16.getPendingPaymentChallenge() === obj22) {
                const result2 = closure_130_16.setPendingPaymentChallenge(null);
              }
              c4 = 0;
              c6 = 3;
              return { value, done: true };
            } else {
              error = value.error;
              if (null != error) {
                obj = { error };
                const obj25 = { error };
              } else {
                obj = {};
              }
              c4 = 1;
              if (closure_130_16.getPendingPaymentChallenge() === obj22) {
                const result3 = closure_130_16.setPendingPaymentChallenge(null);
              }
              c4 = 0;
              c6 = 3;
              return { value: obj, done: true };
            }
            closure_4 = value;
            if (null == closure_4) {
              c4 = 0;
              c6 = 3;
              return { value: { error: "unable to load stripe" }, done: true };
            } else {
              c5 = 5;
              c6 = 1;
              const obj28 = { value: closure_4.retrievePaymentIntent(clientSecret), done: false };
              return obj28;
            }
          }
        } catch (tmp81) {
          error = tmp81;
          if (0 === c4) {
            c6 = 3;
            throw tmp81;
          } else if (1 === tmp83) {
            c5 = 1;
          } else {
            c5 = 6;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
({ Endpoints: metroRequire, PaymentSettings: metroImportDefault } = Constants);
let tmp3 = new LoggerDefault("StripeUtils");
const logger = tmp3;
const map = new Map();
const set = new Set();
let closure_12 = { REQUIRES_PAYMENT_METHOD: "requires_payment_method", REQUIRES_CONFIRMATION: "requires_confirmation", REQUIRES_ACTION: "requires_action", PROCESSING: "processing", CANCELED: "canceled", SUCCEEDED: "succeeded" };
class StripeInstanceState {
  constructor() {
    return Object.assign({ pendingPaymentChallenge: null });
  }
  setPendingPaymentChallenge(pendingPaymentChallenge) {
    this.pendingPaymentChallenge = pendingPaymentChallenge;
  }
  getPendingPaymentChallenge() {
    return this.pendingPaymentChallenge;
  }
  isStripeInstanceLockedByAnotherPayment(arg0) {
    return null != this.pendingPaymentChallenge && tmp.pendingPaymentChallenge.paymentId !== arg0;
  }
}
const prototype = StripeInstanceState.prototype;
const merged = Object.assign({ pendingPaymentChallenge: null });
let closure_18 = { "en-US": "en", "zh-CN": "zh", "sv-SE": "sv" };
let result = size.fileFinishedImporting("utils/StripeUtils.tsx");

export function validateExpiry(arg0) {
  let tmp4;
  let tmp5;
  function parseExpString(str) {
    let items1;
    let tmp5;
    let tmp6;
    let closure_0 = str;
    const parts = str.split(/[.\-/\s]+/g);
    if (2 !== parts.length) {
      let _HermesInternal = HermesInternal;
      let str3 = "You passed an invalid expiration date ";
      let combined = "You passed an invalid expiration date " + str + "" + "Please pass a string containing a numeric month and year such as `01-17` or `2015 / 05`";
    }
    const mapped = parts.map((item) => {
      const parsed = parseInt(item);
      if (isNaN(parsed)) {
        const _HermesInternal = HermesInternal;
        let str3 = "" + parts + " is not a number.";
        const tmp3 = closure_0;
        if (str3 == null) {
          str3 = "";
        }
        const _HermesInternal2 = HermesInternal;
        const combined = "You passed an invalid expiration date " + tmp3 + str3 + "Please pass a string containing a numeric month and year such as `01-17` or `2015 / 05`";
      }
      if (parsed < 1) {
        const _HermesInternal3 = HermesInternal;
        const combined1 = "" + parsed + " is less than one.";
        let str8 = combined1;
        const tmp7 = closure_0;
        if (combined1 == null) {
          str8 = "";
        }
        const _HermesInternal4 = HermesInternal;
        const combined2 = "You passed an invalid expiration date " + tmp7 + str8 + "Please pass a string containing a numeric month and year such as `01-17` or `2015 / 05`";
      }
      return parsed;
    });
    if (mapped[0] > 12) {
      const items = [, ];
      [arr3[1], arr3[0]] = mapped;
      items1 = items;
    } else {
      items1 = [, ];
      [arr2[0], arr2[1]] = mapped;
    }
    [tmp5, tmp6] = _slicedToArray(items1, 2);
    const tmp4 = _slicedToArray(items1, 2);
    if (tmp5 > 12) {
      let tmp7 = globalThis;
      let _HermesInternal2 = HermesInternal;
      let str6 = "Month must be a number 1-12, not " + tmp5 + ".";
      if (str6 == null) {
        str6 = "";
      }
      let _HermesInternal3 = HermesInternal;
      let str8 = "You passed an invalid expiration date ";
      let combined1 = "You passed an invalid expiration date " + str + str6 + "Please pass a string containing a numeric month and year such as `01-17` or `2015 / 05`";
    }
    let sum = tmp6;
    if (tmp6 < 100) {
      sum = tmp6 + 2000;
    }
    const items2 = [tmp5, sum];
    return items2;
  }
  try {
    let tmp3 = _slicedToArray(parseExpString(arg0), 2);
    [tmp4, tmp5] = tmp3;
    const tmp6 = globalThis;
    const _Date = Date;
    let tmp7 = tmp5;
    const self = this;
    const self2 = this;
    const date = new Date(tmp5, tmp4);
    const _Date2 = Date;
    const self3 = this;
    const self4 = this;
    const date1 = new Date();
    date.setMonth(date.getMonth() - 1);
    date.setMonth(date.getMonth() + 1, 1);
    return date > date1;
  } catch (err) {
    return false;
  }
}
export { getStripe };
export { fetchStripePaymentIntentInfo };
export function getStripeClientMode() {
  let str2;
  if (null == metroImportDefault.STRIPE.KEY) {
    logger.warn("getStripeClientMode() called before PaymentSettings.STRIPE.KEY initialized: ", metroImportDefault.STRIPE.KEY);
    str2 = "unknown";
  } else {
    const KEY = tmp.STRIPE.KEY;
    str2 = "live";
    if (!KEY.startsWith("pk_live")) {
      const KEY2 = tmp.STRIPE.KEY;
      let str4 = "test";
      if (!KEY2.startsWith("pk_test")) {
        logger.warn("Unexpected value for Stripe public key: ", metroImportDefault.STRIPE.KEY);
        str4 = "unknown";
      }
      str2 = str4;
    }
  }
  return str2;
}
export function parseStripePaymentMethod(billing_details) {
  let str2;
  let str3;
  let str4;
  let str5;
  let str6;
  let str7;
  billing_details = billing_details.billing_details;
  let address = billing_details.address;
  if (address == null) {
    address = {};
  }
  let str = billing_details.name;
  if (str == null) {
    str = "";
  }
  obj = { name: str, line1: str2, line2: str3, city: str4, state: str5, country: str6, postalCode: str7 };
  str2 = address.line1;
  if (str2 == null) {
    str2 = "";
  }
  str3 = address.line2;
  if (str3 == null) {
    str3 = "";
  }
  str4 = address.city;
  if (str4 == null) {
    str4 = "";
  }
  str5 = address.state;
  if (str5 == null) {
    str5 = "";
  }
  str6 = address.country;
  if (str6 == null) {
    str6 = "";
  }
  str7 = address.postal_code;
  if (str7 == null) {
    str7 = "";
  }
  return { token: billing_details.id, billingAddressInfo: obj };
}
export function parseBillingAddressInfoToStripeBillingDetails(c1) {
  return { name: c1.name, address: { line1: c1.line1, line2: c1.line2, city: c1.city, state: c1.state, postal_code: c1.postalCode, country: c1.country } };
}
export const STRIPE_INSTANCE_STATE = merged;
export function authenticatePaymentIntentForPaymentId() {
  return obj(...arguments);
}
export function getStripeElementLocale(arg0) {
  let tmp = closure_18[arg0];
  if (tmp == null) {
    tmp = arg0;
  }
  return tmp;
}
export function useStripeLocale() {
  const items = [LocaleStore];
  obj = get_initialized;
  return obj.useStateFromStores(items, () => {
    locale = locale.locale;
    let tmp = closure_1_18[locale];
    if (tmp == null) {
      tmp = locale;
    }
    return tmp;
  });
}
