// Module ID: 6289
// Function ID: 6290
// Name: EmojiTermsImporter
// Dependencies: [5, 1118, 6290, 6291, 6292, 6293, 6294, 6295, 6296, 6297, 6298, 6299, 6300, 6301, 6302, 6303, 6304, 6305, 6306, 6307, 6308, 6309, 6310, 6311, 6312, 6313, 6314, 6315, 6316, 6317, 6318, 2]

// Module 6289 (EmojiTermsImporter)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import "AssetRegistry";
import AssetRegistry_mod from "AssetRegistry" /* 6318 */;
import size from "module_2" /* 2 */;

let c2, c3;

const f93317 = async (arg0, value) => {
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
let obj = { bg: _asyncToGenerator(f93317), cs: _asyncToGenerator(f93317), da: _asyncToGenerator(f93317), de: _asyncToGenerator(f93317), el: _asyncToGenerator(f93317), "en-US": _asyncToGenerator(f93317), "es-ES": _asyncToGenerator(f93317), "es-419": _asyncToGenerator(f93317), fi: _asyncToGenerator(f93317), fr: _asyncToGenerator(f93317), hr: _asyncToGenerator(f93317), hu: _asyncToGenerator(f93317), it: _asyncToGenerator(f93317), ja: _asyncToGenerator(f93317), ko: _asyncToGenerator(f93317), lt: _asyncToGenerator(f93317), nl: _asyncToGenerator(f93317), no: _asyncToGenerator(f93317), pl: _asyncToGenerator(f93317), "pt-BR": _asyncToGenerator(f93317), ro: _asyncToGenerator(f93317), ru: _asyncToGenerator(f93317), "sv-SE": _asyncToGenerator(f93317), th: _asyncToGenerator(f93317), tr: _asyncToGenerator(f93317), uk: _asyncToGenerator(f93317), vi: _asyncToGenerator(f93317), "zh-CN": _asyncToGenerator(f93317), hi: _asyncToGenerator(f93317) };
let AssetRegistry = AssetRegistry_mod;
const result = size.fileFinishedImporting("modules/emoji_terms/EmojiTermsImporter.native.js");

export const emojiTermsImporter = obj;
