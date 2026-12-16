// Module ID: 11928
// Function ID: 11929
// Name: actions/GiftCodeActionCreators
// Dependencies: [5, 1071, 10335, 10364, 572, 1288, 1259, 5984, 5878, 11929, 2126, 2]
// Exports: openGiftCodeRedeemModal, redeemGiftCode

// Module 11928 (actions/GiftCodeActionCreators)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let channel_id, closure_1, closure_2, closure_3, code, entitlement, id;

let closure_4;
let hasOwnProperty;
function redeemGiftCode() {
  return obj(...arguments);
}
let value = function _redeemGiftCode() {
  const obj = _asyncToGenerator(async (code) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    const iter = (async function(arg0, value) {
      let c0;
      let obj9;
      let options;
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
        let c4;
        try {
          let onRedeemed;
          let channelId;
          let paymentSource;
          let billingError;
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
              closure_1 = tmp4;
              code = undefined;
              options = undefined;
              onRedeemed = undefined;
              ({ code: c0, options } = closure_0);
              const tmp56 = closure_0;
              if (options === undefined) {
                options = closure_2_6;
              }
              onRedeemed = tmp56.onRedeemed;
              channelId = undefined;
              channel_id = undefined;
              paymentSource = undefined;
              id = undefined;
              entitlement = undefined;
              billingError = undefined;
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
              const obj18 = closure_130_0(closure_130_2[2]);
              if (obj18.getIsPaymentsBlocked()) {
                closure_130_1(closure_130_2[3])();
                c6 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                channelId = options.channelId;
                let tmp31 = null;
                if (undefined !== channelId) {
                  tmp31 = channelId;
                }
                channel_id = tmp31;
                paymentSource = options.paymentSource;
                let tmp36 = null;
                if (undefined !== paymentSource) {
                  tmp36 = paymentSource;
                }
                id = tmp36;
                const obj8 = { type: "GIFT_CODE_REDEEM", code };
                const obj7 = closure_130_1(closure_130_2[4]);
                obj7.dispatch(obj8);
                c4 = 1;
                const HTTP = closure_130_0(closure_130_2[5]).HTTP;
                const request = { url: closure_130_4.GIFT_CODE_REDEEM(code), body: obj9, oldFormErrors: true, rejectWithError: false };
                const post = HTTP.post;
                obj9 = { channel_id, payment_source_id: id };
                id = undefined;
                if (id != null) {
                  id = id.id;
                }
                c5 = 3;
                c6 = 1;
                const obj10 = { value: post(request), done: false };
                return obj10;
              }
            }
          } else if (2 === c5) {
            c4 = 0;
            let closure_9 = closure_3;
            const self = this;
            const self2 = this;
            billingError = new closure_130_0(closure_130_2[7]).BillingError(closure_9);
            const obj11 = { type: "GIFT_CODE_REDEEM_FAILURE", code, error: billingError };
            const obj4 = closure_130_1(closure_130_2[4]);
            obj4.dispatch(obj11);
            const obj6 = closure_130_1(closure_130_2[6]);
            obj6.track(closure_130_5.OPEN_MODAL, { type: "gift_accept", location: null });
            throw billingError;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            return { value, done: true };
          } else {
            entitlement = value;
            const obj13 = { type: "GIFT_CODE_REDEEM_SUCCESS", code };
            const obj15 = closure_130_1(closure_130_2[4]);
            obj15.dispatch(obj13);
            const obj17 = closure_130_1(closure_130_2[6]);
            obj17.track(closure_130_5.OPEN_MODAL, { type: "gift_accept" });
            if (onRedeemed != null) {
              onRedeemed();
            }
            value = { code, entitlement };
            c4 = 0;
            c6 = 3;
            return { value, done: true };
          }
        } catch (tmp57) {
          closure_3 = tmp57;
          if (0 === c4) {
            c6 = 3;
            throw tmp57;
          } else {
            c5 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
function openGiftCodeRedeemModal(c0, fromServer) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code: c0, giftCodeDebugOverride: fromServer };
  obj.pushLazy(asyncRequire(11929, dependencyMap.paths), obj2, "GIFT_CODE_REDEEM_MODAL_KEY");
}
({ Endpoints: closure_4, AnalyticEvents: hasOwnProperty } = Constants);
let closure_6 = Object.freeze({});
const result = size.fileFinishedImporting("actions/native/GiftCodeActionCreators.tsx");

export default { redeemGiftCode, openGiftCodeRedeemModal };
export { redeemGiftCode };
export { openGiftCodeRedeemModal };
