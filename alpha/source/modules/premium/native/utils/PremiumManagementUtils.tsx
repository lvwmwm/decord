// Module ID: 10549
// Function ID: 10550
// Name: PremiumManagementUtils
// Dependencies: [1071, 1082, 21, 3, 5831, 1114, 1383, 1634, 10550, 10552, 2]
// Exports: getExternalManagementMessage, getPremiumManagementMethod

// Module 10549 (PremiumManagementUtils)
import LoggerDefault from "Logger" /* 3 */;
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 1082 */;
import intl7 from "intl" /* 1114 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5831 */;
import BillingStandaloneNativeUtils from "BillingStandaloneNativeUtils" /* 10550 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

function defaultMobileWebNitroManagementSuccessCallback() {
  return logger.log("Successfully opened mobile web Nitro Management page");
}
function defaultMobileWebNitroManagementFailureCallback(arg0) {
  let intl;
  let intl2;
  logger.error("Failed to open mobile web Nitro Management page, error response: ", arg0);
  const obj = { title: intl.string(intl7.t.NrBVjw), body: intl2.string(intl7.t["gD+grx"]), hideActionSheet: true };
  const show = actions_AlertActionCreatorsDefault.show;
  actions_AlertActionCreatorsDefault;
  intl = intl7.intl;
  intl2 = intl7.intl;
  show(obj);
}
const SubscriptionStatusTypes = Constants.SubscriptionStatusTypes;
let closure_4 = Constants2.PaymentGatewayToFriendlyName;
const jsx = Fragment.jsx;
let tmp2 = new LoggerDefault("PremiumManagementUtils");
const logger = tmp2;
const PremiumManagementMethod = { IN_APP: "manage_in_app", IN_EXTERNAL_MOBILE_PAYMENT_GATEWAY: "manage_in_external_mobile_payment_gateway", IN_WEB: "manage_in_web" };
let result = size.fileFinishedImporting("modules/premium/native/utils/PremiumManagementUtils.tsx");

export const MobileWebDestinationTypes = { PREMIUM_MANAGEMENT: "premium_management" };
export { PremiumManagementMethod };
export function getPremiumManagementMethod(isOnPlatformMatchingExternalPaymentGateway) {
  let tmp = null;
  if (null != isOnPlatformMatchingExternalPaymentGateway) {
    let IN_WEB;
    if (isOnPlatformMatchingExternalPaymentGateway.isOnPlatformMatchingExternalPaymentGateway) {
      IN_WEB = obj.IN_APP;
    } else {
      if (isOnPlatformMatchingExternalPaymentGateway.isPurchasedExternally) {
        if (null != isOnPlatformMatchingExternalPaymentGateway.paymentGateway) {
          IN_WEB = obj.IN_EXTERNAL_MOBILE_PAYMENT_GATEWAY;
        }
      }
      IN_WEB = obj.IN_WEB;
    }
    tmp = IN_WEB;
  }
  return tmp;
}
export function getExternalManagementMessage(subscription, arg1) {
  let _null;
  let obj;
  let tmp = arg1;
  if (arg1 === undefined) {
    tmp = null;
  }
  _require = tmp;
  let tmp2 = null;
  if (null != subscription) {
    let IN_WEB;
    if (subscription.isOnPlatformMatchingExternalPaymentGateway) {
      let tmp5 = obj;
      IN_WEB = obj.IN_APP;
    } else {
      if (subscription.isPurchasedExternally) {
        if (null != subscription.paymentGateway) {
          let tmp4 = obj;
          IN_WEB = obj.IN_EXTERNAL_MOBILE_PAYMENT_GATEWAY;
        }
      }
      IN_WEB = obj.IN_WEB;
    }
    tmp2 = IN_WEB;
  }
  if (null != tmp2) {
    if (tmp2 !== obj.IN_APP) {
      let stringResult;
      const obj8 = require("PlatformUtils");
      if (obj8.isIOS()) {
        const intl2 = tmp15(1114).intl;
        stringResult = intl2.string(tmp15(1114).t.ccGCTu);
      } else {
        const tmp15Result = require("MetaQuestUtils");
        const isMetaQuestResult = tmp15Result.isMetaQuest();
        const intl = tmp15(1114).intl;
        const string = intl.string;
        const t = tmp15(1114).t;
        if (isMetaQuestResult) {
          stringResult = string(t.OPUqI3);
        } else {
          stringResult = string(t.wuQpJD);
        }
      }
      if (tmp2 === obj.IN_EXTERNAL_MOBILE_PAYMENT_GATEWAY) {
        if (null != subscription) {
          if (null != subscription.paymentGateway) {
            const intl6 = tmp15(1114).intl;
            obj = { mobilePlatform: stringResult, externalPaymentGateway: closure_4[subscription.paymentGateway] };
            return intl6.formatToPlainString(require("intl").t.cFZnqX, obj);
          }
        }
      }
      if (tmp2 === obj.IN_WEB) {
        if (null != tmp) {
          if (tmp.shouldAllowExternalManagement) {
            let formatResult;
            const tmp15Result3 = require("PlatformUtils");
            if (!tmp15Result3.isIOS()) {
              require("MetaQuestUtils");
            }
            let status;
            if (subscription != null) {
              status = subscription.status;
            }
            const tmp10 = status === SubscriptionStatusTypes.CANCELED || status === SubscriptionStatusTypes.PAUSE_PENDING || status === SubscriptionStatusTypes.PAST_DUE;
            if (tmp.returnCtaAsComponent) {
              const LinkButton = tmp15(10552).LinkButton;
              const intl5 = tmp15(1114).intl;
              const string2 = intl5.string;
              const t2 = tmp15(1114).t;
              formatResult = <LinkButton containerStyle={{ justifyContent: "flex-start" }} onPress={function onPress() {
                let result;
                if (null != _null) {
                  const obj = BillingStandaloneNativeUtils;
                  const obj2 = { loadId: _null.loadId };
                  const tmp5 = null != _null.onSuccessCallback ? _null.onSuccessCallback : defaultMobileWebNitroManagementSuccessCallback;
                  const tmp6 = null != _null.onFailureCallback ? _null.onFailureCallback : defaultMobileWebNitroManagementFailureCallback;
                  result = obj.goToStandaloneNitroManagementFromMobileApp("premium_external_management", obj2, tmp5, tmp6);
                }
                return result;
              }} text={string2(tmp10 ? t2.tqSSSA : t2["olSp/D"])} variant="body-sm/semibold" />;
            } else {
              function manageExternalNitroSubscription() {
                if (null != _null) {
                  const obj = BillingStandaloneNativeUtils;
                  const obj2 = { loadId: _null.loadId };
                  const tmp4 = null != _null.onSuccessCallback ? _null.onSuccessCallback : defaultMobileWebNitroManagementSuccessCallback;
                  const tmp5 = null != _null.onFailureCallback ? _null.onFailureCallback : defaultMobileWebNitroManagementFailureCallback;
                  return obj.goToStandaloneNitroManagementFromMobileApp("premium_external_management", obj2, tmp4, tmp5);
                }
              }
              const intl4 = tmp15(1114).intl;
              const obj3 = { manageExternalNitroSubscription };
              formatResult = intl4.format(tmp15(1114).t.IERwUb, obj3);
            }
            return formatResult;
          }
        }
        const intl3 = tmp15(1114).intl;
        const obj4 = { mobilePlatform: stringResult };
        return intl3.formatToPlainString(require("intl").t.CnoyAN, obj4);
      } else {
        return null;
      }
    }
  }
  return null;
}
