// Module ID: 2188
// Function ID: 2189
// Name: InvoiceRecord
// Dependencies: [1409, 1071, 2189, 2]

// Module 2188 (InvoiceRecord)
import Constants from "Constants" /* 1071 */;
import PremiumSubscriptionInvoiceItem from "PremiumSubscriptionInvoiceItem" /* 2189 */;
import Record from "Record" /* 1409 */;
import size from "module_2" /* 2 */;

let billing_facet, order_line_items;

const PaymentGateways = Constants.PaymentGateways;
class BaseInvoiceRecord extends Record {
  constructor(currency) {
    let invoiceItems;
    const tmp = new BaseInvoiceRecord(new.target, this, currency);
    ({ id: tmp.id, total: tmp.total, subtotal: tmp.subtotal, tax: tmp.tax, currency: tmp.currency, invoiceItems } = currency);
    if (invoiceItems == null) {
      invoiceItems = [];
    }
    tmp.invoiceItems = invoiceItems;
    return tmp;
  }
  static createFromServer(currency) {
    let id;
    let invoice_items;
    let subtotal;
    let tax;
    let total;
    ({ id, total, subtotal, tax, invoice_items } = currency);
    currency = currency.currency;
    let mapped = invoice_items.map((skuId) => ({ skuId: skuId.sku_id, quantity: skuId.quantity, description: skuId.description }));
    const tmp2 = BaseInvoiceRecord;
    if (typeof BaseInvoiceRecord === "function") {
      const self = this;
      const self2 = this;
      const tmp4 = new BaseInvoiceRecord(tmp, invoice_items, tmp2, this, id, total, subtotal, tax);
      tmp4.id = id;
      tmp4.total = total;
      tmp4.subtotal = subtotal;
      tmp4.tax = tax;
      tmp4.currency = currency;
      if (mapped == null) {
        mapped = [];
      }
      tmp4.invoiceItems = mapped;
      return tmp4;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
  static createInvoiceFromOrder(billing_facet) {
    let currency;
    let invoiceItems;
    let tax;
    let closure_0 = billing_facet;
    billing_facet = billing_facet.billing_facet;
    let invoice_preview = null;
    if (null != billing_facet) {
      invoice_preview = billing_facet.invoice_preview;
    }
    if (null == invoice_preview) {
      return null;
    } else {
      const line_items = invoice_preview.line_items;
      const mapped = line_items.map((unit_price) => {
        let obj2;
        order_line_items = unit_price;
        order_line_items = order_line_items.order_line_items;
        const found = order_line_items.find((id) => id.id === closure_0.ref_order_line_item_id);
        let tmp2 = null;
        if (null != found) {
          const obj = { skuId: found.sku_id, unitPrice: obj2, quantity: unit_price.quantity };
          tmp2 = obj;
          obj2 = { amount: unit_price.unit_price, currency: invoice_preview.currency };
        }
        return tmp2;
      });
      let obj = { total: null, subtotal: null, tax, currency, invoiceItems: mapped.filter((item) => null != item) };
      ({ total: obj.total, subtotal: obj.subtotal, tax } = invoice_preview);
      currency = invoice_preview.currency;
      const self3 = this;
      if (typeof BaseInvoiceRecord === "function") {
        const self = this;
        const self2 = this;
        const tmp4 = new BaseInvoiceRecord(tmp, tax, currency, tmp6);
        ({ id: tmp4.id, total: tmp4.total, subtotal: tmp4.subtotal, tax: tmp4.tax, currency: tmp4.currency, invoiceItems } = obj);
        if (invoiceItems == null) {
          invoiceItems = [];
        }
        tmp4.invoiceItems = invoiceItems;
        return tmp4;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    }
  }
  getInvoicePreviewLineItemForSku(skuId) {
    let closure_0 = skuId;
    const invoiceItems = this.invoiceItems;
    let found = invoiceItems.find((skuId) => skuId.skuId === skuId);
    if (found == null) {
      found = null;
    }
    return found;
  }
  getInvoicePreviewLineItemUnitPriceForSku(skuId) {
    const invoicePreviewLineItemForSku = this.getInvoicePreviewLineItemForSku(skuId);
    let amount = null;
    if (null != invoicePreviewLineItemForSku) {
      amount = null;
      if (null != invoicePreviewLineItemForSku.unitPrice) {
        amount = invoicePreviewLineItemForSku.unitPrice.amount;
      }
    }
    return amount;
  }
}
const prototype = BaseInvoiceRecord.prototype;
class InvoiceRecord extends BaseInvoiceRecord {
  constructor(arg0) {
    let invoiceItems;
    let paymentLegs;
    const tmp = new InvoiceRecord(arg0, new.target, this);
    ({ id: tmp.id, invoiceItems } = arg0);
    if (invoiceItems == null) {
      invoiceItems = [];
    }
    tmp.invoiceItems = invoiceItems;
    ({ taxInclusive: tmp.taxInclusive, subscriptionPeriodStart: tmp.subscriptionPeriodStart, subscriptionPeriodEnd: tmp.subscriptionPeriodEnd, status: tmp.status, orbsReward: tmp.orbsReward, checkoutContext: tmp.checkoutContext, applyWalletBalance: tmp.applyWalletBalance, paymentLegs } = arg0);
    if (paymentLegs == null) {
      paymentLegs = [];
    }
    tmp.paymentLegs = paymentLegs;
    return tmp;
  }
  static createInvoiceFromServer(body) {
    let invoiceItems;
    let mapped;
    let paymentLegs;
    let tmp3;
    const obj = { id: body.id, invoiceItems: mapped, total: null, subtotal: null, currency: null, tax: null, taxInclusive: null, subscriptionPeriodStart: new Date(body.subscription_period_start), subscriptionPeriodEnd: new Date(body.subscription_period_end), status: null, orbsReward: null, checkoutContext: null, paymentLegs: null };
    const invoice_items = body.invoice_items;
    mapped = undefined;
    const tmp = InvoiceRecord;
    if (invoice_items != null) {
      mapped = invoice_items.map(PremiumSubscriptionInvoiceItem.createInvoiceItemFromServer);
      tmp3 = require;
    }
    ({ total: obj.total, subtotal: obj.subtotal, currency: obj.currency, tax: obj.tax, tax_inclusive: obj.taxInclusive } = body);
    const _Date = Date;
    const _Date2 = Date;
    new Date(body.subscription_period_start);
    ({ status: obj.status, orbs_reward: obj.orbsReward, checkout_context: obj.checkoutContext, payment_legs: obj.paymentLegs } = body);
    new Date(body.subscription_period_end);
    if (typeof tmp === "function") {
      const self = this;
      const self2 = this;
      const tmp9 = new InvoiceRecord(obj, tmp3, _Date, _Date2, this);
      ({ id: tmp9.id, invoiceItems } = obj);
      if (invoiceItems == null) {
        invoiceItems = [];
      }
      tmp9.invoiceItems = invoiceItems;
      ({ taxInclusive: tmp9.taxInclusive, subscriptionPeriodStart: tmp9.subscriptionPeriodStart, subscriptionPeriodEnd: tmp9.subscriptionPeriodEnd, status: tmp9.status, orbsReward: tmp9.orbsReward, checkoutContext: tmp9.checkoutContext, applyWalletBalance: tmp9.applyWalletBalance, paymentLegs } = obj);
      if (paymentLegs == null) {
        paymentLegs = [];
      }
      tmp9.paymentLegs = paymentLegs;
      return tmp9;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
  static createFromOrder(billing_facet) {
    let apply_wallet_balance;
    let checkout_context;
    let date;
    let date1;
    let invoiceItems;
    let mapped1;
    let paymentLegs;
    let tmp10;
    let closure_0 = billing_facet;
    billing_facet = billing_facet.billing_facet;
    let invoice_preview = null;
    if (null != billing_facet) {
      invoice_preview = billing_facet.invoice_preview;
    }
    if (null == invoice_preview) {
      return null;
    } else {
      const line_items = invoice_preview.line_items;
      const mapped = line_items.map((ref_order_line_item_id) => {
        let discounts;
        let obj2;
        let subscription_plan_id;
        order_line_items = ref_order_line_item_id;
        order_line_items = order_line_items.order_line_items;
        const found = order_line_items.find((id) => id.id === closure_0.ref_order_line_item_id);
        let tmp2 = null;
        if (null != found) {
          let obj = {
            id: ref_order_line_item_id.ref_order_line_item_id,
            skuId: null,
            subscriptionPlanId: subscription_plan_id,
            subscriptionPlanPrice: null,
            amount: null,
            quantity: null,
            unitPrice: obj2,
            discounts: discounts.map((type) => {
                let discount_id;
                let percentage_amount;
                let str;
                const obj = { type: type.type, amount: type.amount, description: str, percentage_amount, discount_id };
                str = type.description;
                if (str == null) {
                  str = "";
                }
                percentage_amount = type.percentage_amount;
                discount_id = type.discount_id;
                return obj;
              })
          };
          ({ sku_id: obj.skuId, subscription_plan_id } = found);
          if (subscription_plan_id == null) {
            subscription_plan_id = "";
          }
          ({ unit_price: obj.subscriptionPlanPrice, total: obj.amount, quantity: obj.quantity } = ref_order_line_item_id);
          discounts = ref_order_line_item_id.discounts;
          tmp2 = obj;
          obj2 = { amount: ref_order_line_item_id.unit_price, currency: invoice_preview.currency };
        }
        return tmp2;
      });
      const line_items1 = invoice_preview.line_items;
      let found = mapped.filter((item) => null != item);
      const reduced = line_items1.reduce((acc, orbs_reward) => {
        let num = orbs_reward.orbs_reward;
        if (num == null) {
          num = 0;
        }
        return acc + num;
      }, 0);
      let payment_legs = invoice_preview.payment_legs;
      if (payment_legs == null) {
        payment_legs = [];
      }
      let obj = { id: "", invoiceItems: found, total: null, subtotal: null, currency: null, tax: null, taxInclusive: null, subscriptionPeriodStart: date, subscriptionPeriodEnd: date1, orbsReward: tmp10, checkoutContext: checkout_context, applyWalletBalance: apply_wallet_balance, paymentLegs: mapped1 };
      ({ total: obj.total, subtotal: obj.subtotal, currency: obj.currency, tax: obj.tax, tax_inclusive: obj.taxInclusive } = invoice_preview);
      const _Date = Date;
      const self2 = this;
      let num = 0;
      mapped1 = payment_legs.map((amount) => {
        let available_balance;
        let payment_source_id;
        const obj = { amount: amount.amount, currency: invoice_preview.currency, payment_id: null, payment_gateway: amount.payment_gateway, payment_source_id, available_balance, amount_short: amount.amount_short };
        payment_source_id = amount.payment_source_id;
        if (payment_source_id == null) {
          payment_source_id = null;
        }
        available_balance = amount.available_balance;
        return obj;
      });
      const self = this;
      const _Date2 = Date;
      const self4 = this;
      const self3 = this;
      date = new Date(0);
      tmp10 = undefined;
      date1 = new Date(0);
      const tmp4 = InvoiceRecord;
      if (reduced > 0) {
        tmp10 = reduced;
      }
      checkout_context = billing_facet.checkout_context;
      apply_wallet_balance = undefined;
      if (billing_facet != null) {
        apply_wallet_balance = billing_facet.apply_wallet_balance;
      }
      const self5 = this;
      if (typeof tmp4 === "function") {
        const self6 = this;
        const self7 = this;
        const tmp14 = new InvoiceRecord(obj, tmp, self, self3, reduced, tmp10);
        ({ id: tmp14.id, invoiceItems } = obj);
        if (invoiceItems == null) {
          invoiceItems = [];
        }
        tmp14.invoiceItems = invoiceItems;
        ({ taxInclusive: tmp14.taxInclusive, subscriptionPeriodStart: tmp14.subscriptionPeriodStart, subscriptionPeriodEnd: tmp14.subscriptionPeriodEnd, status: tmp14.status, orbsReward: tmp14.orbsReward, checkoutContext: tmp14.checkoutContext, applyWalletBalance: tmp14.applyWalletBalance, paymentLegs } = obj);
        if (paymentLegs == null) {
          paymentLegs = [];
        }
        tmp14.paymentLegs = paymentLegs;
        return tmp14;
      } else {
        let str = "Trying to call a non-function";
        throw new TypeError("Trying to call a non-function");
      }
    }
  }
  static createFromOTPPreview(body) {
    let apply_wallet_balance;
    let invoiceItems;
    let paymentLegs;
    let tmp3;
    const invoice_items = body.invoice_items;
    let mapped;
    if (invoice_items != null) {
      mapped = invoice_items.map(PremiumSubscriptionInvoiceItem.createInvoiceItemFromServer);
      tmp3 = require;
    }
    const obj = { id: "", invoiceItems: mapped, total: body.amount, subtotal: body.subtotal, currency: body.currency, tax: body.tax, taxInclusive: body.tax_inclusive, subscriptionPeriodStart: new Date(0), subscriptionPeriodEnd: new Date(0), orbsReward: null, checkoutContext: null, applyWalletBalance: apply_wallet_balance, paymentLegs: body.payment_legs };
    new Date(0);
    ({ orbs_reward: obj.orbsReward, checkout_context: obj.checkoutContext, apply_wallet_balance } = body);
    new Date(0);
    if (typeof InvoiceRecord === "function") {
      const self = this;
      const self2 = this;
      const tmp9 = new InvoiceRecord(obj, tmp3, this, this, apply_wallet_balance, InvoiceRecord);
      ({ id: tmp9.id, invoiceItems } = obj);
      if (invoiceItems == null) {
        invoiceItems = [];
      }
      tmp9.invoiceItems = invoiceItems;
      ({ taxInclusive: tmp9.taxInclusive, subscriptionPeriodStart: tmp9.subscriptionPeriodStart, subscriptionPeriodEnd: tmp9.subscriptionPeriodEnd, status: tmp9.status, orbsReward: tmp9.orbsReward, checkoutContext: tmp9.checkoutContext, applyWalletBalance: tmp9.applyWalletBalance, paymentLegs } = obj);
      if (paymentLegs == null) {
        paymentLegs = [];
      }
      tmp9.paymentLegs = paymentLegs;
      return tmp9;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
  getWalletAmount() {
    let constants;
    const paymentLegs = this.paymentLegs;
    return paymentLegs.reduce((acc, payment_gateway) => {
      let diff = acc;
      if (payment_gateway.payment_gateway === constants.TDS) {
        let num = payment_gateway.amount_short;
        const sum = acc + payment_gateway.amount;
        if (num == null) {
          num = 0;
        }
        diff = sum - num;
      }
      return diff;
    }, 0);
  }
  getAmountDue() {
    return this.total - this.getWalletAmount();
  }
  findInvoiceItemByPlanId(id) {
    let closure_0 = id;
    const invoiceItems = this.invoiceItems;
    let found = invoiceItems.find((subscriptionPlanId) => subscriptionPlanId.subscriptionPlanId === id);
    if (found == null) {
      found = null;
    }
    return found;
  }
  getDiscountIdIfExists() {
    const invoiceItems = this.invoiceItems;
    const found = invoiceItems.find((discounts) => discounts.discounts.length > 0);
    if (null != found) {
      if (0 !== found.discounts.length) {
        const first = found.discounts[0];
        if (null != first) {
          return first.discount_id;
        }
      }
    }
  }
}
const prototype2 = InvoiceRecord.prototype;
Object.defineProperty(prototype2, "hasGiftCardBalanceApplied", {
  get: function hasGiftCardBalanceApplied() {
    return this.getWalletAmount() > 0;
  },
  set: undefined
});
Object.defineProperty(prototype2, "isSplitWithGiftCard", {
  get: function isSplitWithGiftCard() {
    const walletAmount = this.getWalletAmount();
    return walletAmount > 0 && walletAmount < this.total;
  },
  set: undefined
});
const result = size.fileFinishedImporting("records/InvoiceRecord.tsx");

export default InvoiceRecord;
export { BaseInvoiceRecord };
