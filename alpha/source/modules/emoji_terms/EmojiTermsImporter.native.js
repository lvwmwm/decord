// Module ID: 6034
// Function ID: 6035
// Name: EmojiTermsImporter
// Dependencies: [5, 1116, 6035, 6036, 6037, 6038, 6039, 6040, 6041, 6042, 6043, 6044, 6045, 6046, 6047, 6048, 6049, 6050, 6051, 6052, 6053, 6054, 6055, 6056, 6057, 6058, 6059, 6060, 6061, 6062, 6063, 2]

// Module 6034 (EmojiTermsImporter)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import "AssetRegistry";
import AssetRegistry_mod from "AssetRegistry" /* 6063 */;
import size from "module_2" /* 2 */;

let c2, c3;

const f91491 = async (arg0, value) => {
  let closure_0;
  let obj3;
  if (c3 === 2) {
    c3 = 3;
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
      c3 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          value = {};
          c2 = 1;
          c3 = 1;
          const obj5 = { value: obj3.loadDeliveredJsonAsset(AssetRegistry, "emoji_terms"), done: false };
          obj3 = AssetRegistry(value[1]);
          return obj5;
        }
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        AssetRegistry = value;
        if (value == null) {
          AssetRegistry = {};
        }
        value.default = AssetRegistry;
        c3 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp11) {
      c3 = 3;
      throw tmp11;
    }
  }
};
let obj = { bg: _asyncToGenerator(f91491), cs: _asyncToGenerator(f91491), da: _asyncToGenerator(f91491), de: _asyncToGenerator(f91491), el: _asyncToGenerator(f91491), "en-US": _asyncToGenerator(f91491), "es-ES": _asyncToGenerator(f91491), "es-419": _asyncToGenerator(f91491), fi: _asyncToGenerator(f91491), fr: _asyncToGenerator(f91491), hr: _asyncToGenerator(f91491), hu: _asyncToGenerator(f91491), it: _asyncToGenerator(f91491), ja: _asyncToGenerator(f91491), ko: _asyncToGenerator(f91491), lt: _asyncToGenerator(f91491), nl: _asyncToGenerator(f91491), no: _asyncToGenerator(f91491), pl: _asyncToGenerator(f91491), "pt-BR": _asyncToGenerator(f91491), ro: _asyncToGenerator(f91491), ru: _asyncToGenerator(f91491), "sv-SE": _asyncToGenerator(f91491), th: _asyncToGenerator(f91491), tr: _asyncToGenerator(f91491), uk: _asyncToGenerator(f91491), vi: _asyncToGenerator(f91491), "zh-CN": _asyncToGenerator(f91491), hi: _asyncToGenerator(f91491) };
let AssetRegistry = AssetRegistry_mod;
const result = size.fileFinishedImporting("modules/emoji_terms/EmojiTermsImporter.native.js");

export const emojiTermsImporter = obj;
