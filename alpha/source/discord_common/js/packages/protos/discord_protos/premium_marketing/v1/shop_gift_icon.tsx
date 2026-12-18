// Module ID: 9788
// Function ID: 9789
// Name: shop_gift_icon
// Dependencies: [32, 1199, 9756, 9746, 2]

// Module 9788 (shop_gift_icon)
import _mod1199 from "module_1199" /* 1199 */;
import localized_string from "localized_string" /* 9746 */;
import gradient2 from "gradient" /* 9756 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let internalBinaryWrite, internalBinaryWrite2;

let tmp;
const T2 = function T() {
  return require("localized_string").LocalizedString;
};
const MessageType = _mod1199.MessageType;
class ShopGiftIcon$Type extends MessageType {
  constructor() {
    const items = [{ no: 1, name: "trinket_animation", kind: "scalar", T: 9 }, , , ];
    const obj = { no: 2, name: "gradient", kind: "message", T };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[2]).Gradient;
      }
    }
    items[1] = obj;
    items[2] = { no: 3, name: "tooltip_text", kind: "scalar", T: 9 };
    items[3] = { no: 4, name: "tooltip_text_localized", kind: "message", T: T2 };
    const tmp2 = new tmp("discord_protos.premium_marketing.v1.ShopGiftIcon", items, T);
    return tmp2;
  }
  create(partialSettings) {
    const obj = { trinketAnimation: "", tooltipText: "" };
    const _Object = Object;
    const obj2 = { enumerable: false, value: this };
    _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, obj2);
    if (undefined !== partialSettings) {
      const tmpResult = _mod1199;
      const result = tmpResult.reflectionMergePartial(this, obj, partialSettings);
    }
    return obj;
  }
  internalBinaryRead(pos, arg1, readUnknownField, arg3) {
    let tmp5;
    let tmp6;
    const self = this;
    let obj = arg3;
    if (arg3 == null) {
      obj = self.create();
    }
    const sum = pos.pos + arg1;
    if (pos.pos < sum) {
      do {
        let tmp4 = _slicedToArray(pos.tag(), 2);
        [tmp5, tmp6] = tmp4;
        if (1 === tmp5) {
          obj.trinketAnimation = pos.string();
        } else if (2 === tmp5) {
          let Gradient = gradient2.Gradient;
          obj.gradient = Gradient.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.gradient);
        } else if (3 === tmp5) {
          obj.tooltipText = pos.string();
        } else if (4 === tmp5) {
          let LocalizedString = localized_string.LocalizedString;
          obj.tooltipTextLocalized = LocalizedString.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.tooltipTextLocalized);
        } else {
          let onRead = readUnknownField.readUnknownField;
          if ("throw" === onRead) {
            let tmp15 = globalThis;
            let _globalThis = globalThis;
            let _HermesInternal = HermesInternal;
            let str = ") for ";
            let str2 = " (wire type ";
            let str3 = "Unknown field ";
            let self2 = this;
            let self3 = this;
            let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
            throw error;
          } else {
            let skipResult = pos.skip(tmp6);
            if (false !== onRead) {
              if (true === onRead) {
                onRead = _mod1199.UnknownFieldHandler.onRead;
              }
              let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
            }
          }
        }
      } while (pos.pos < sum);
    }
    return obj;
  }
  internalBinaryWrite(trinketAnimation, tag, writeUnknownFields) {
    if ("" !== trinketAnimation.trinketAnimation) {
      const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
      tagResult.string(trinketAnimation.trinketAnimation);
    }
    if (trinketAnimation.gradient) {
      const Gradient = gradient2.Gradient;
      internalBinaryWrite = Gradient.internalBinaryWrite;
      const gradient = trinketAnimation.gradient;
      const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
      const internalBinaryWriteResult = internalBinaryWrite(gradient, tagResult1.fork(), writeUnknownFields);
      const joined = internalBinaryWriteResult.join();
    }
    if ("" !== trinketAnimation.tooltipText) {
      const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
      tagResult2.string(trinketAnimation.tooltipText);
    }
    if (trinketAnimation.tooltipTextLocalized) {
      const LocalizedString = localized_string.LocalizedString;
      internalBinaryWrite2 = LocalizedString.internalBinaryWrite;
      const tooltipTextLocalized = trinketAnimation.tooltipTextLocalized;
      const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
      const internalBinaryWrite2Result = internalBinaryWrite2(tooltipTextLocalized, tagResult3.fork(), writeUnknownFields);
      const joined1 = internalBinaryWrite2Result.join();
    }
    let onWrite = writeUnknownFields.writeUnknownFields;
    if (false !== onWrite) {
      if (1 == onWrite) {
        onWrite = _mod1199.UnknownFieldHandler.onWrite;
      }
      const self = this;
      onWrite(this.typeName, trinketAnimation, tag);
    }
    return tag;
  }
}
const prototype = ShopGiftIcon$Type.prototype;
let items = [{ no: 1, name: "trinket_animation", kind: "scalar", T: 9 }, , , ];
let obj = { no: 2, name: "gradient", kind: "message", T };
class T {
  constructor() {
    return require("gradient").Gradient;
  }
}
items[1] = obj;
items[2] = { no: 3, name: "tooltip_text", kind: "scalar", T: 9 };
items[3] = { no: 4, name: "tooltip_text_localized", kind: "message", T: T2 };
const prototype1 = new prototype("discord_protos.premium_marketing.v1.ShopGiftIcon", items, tmp, T, ShopGiftIcon$Type, prototype, items);
let result = size.fileFinishedImporting("../discord_common/js/packages/protos/discord_protos/premium_marketing/v1/shop_gift_icon.tsx");

export const ShopGiftIcon = prototype1;
