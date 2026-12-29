// Module ID: 6292
// Function ID: 6293
// Name: EmojiTermsImporter
// Dependencies: [5, 1118, 6293, 6294, 6295, 6296, 6297, 6298, 6299, 6300, 6301, 6302, 6303, 6304, 6305, 6306, 6307, 6308, 6309, 6310, 6311, 6312, 6313, 6314, 6315, 6316, 6317, 6318, 6319, 6320, 6321, 2]

// Module 6292 (EmojiTermsImporter)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import "AssetRegistry";
import AssetRegistry_mod from "AssetRegistry" /* 6321 */;
import size from "module_2" /* 2 */;

let c2, c3;

const f93664 = async (arg0, value) => {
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
let obj = { bg: _asyncToGenerator(f93664), cs: _asyncToGenerator(f93664), da: _asyncToGenerator(f93664), de: _asyncToGenerator(f93664), el: _asyncToGenerator(f93664), "en-US": _asyncToGenerator(f93664), "es-ES": _asyncToGenerator(f93664), "es-419": _asyncToGenerator(f93664), fi: _asyncToGenerator(f93664), fr: _asyncToGenerator(f93664), hr: _asyncToGenerator(f93664), hu: _asyncToGenerator(f93664), it: _asyncToGenerator(f93664), ja: _asyncToGenerator(f93664), ko: _asyncToGenerator(f93664), lt: _asyncToGenerator(f93664), nl: _asyncToGenerator(f93664), no: _asyncToGenerator(f93664), pl: _asyncToGenerator(f93664), "pt-BR": _asyncToGenerator(f93664), ro: _asyncToGenerator(f93664), ru: _asyncToGenerator(f93664), "sv-SE": _asyncToGenerator(f93664), th: _asyncToGenerator(f93664), tr: _asyncToGenerator(f93664), uk: _asyncToGenerator(f93664), vi: _asyncToGenerator(f93664), "zh-CN": _asyncToGenerator(f93664), hi: _asyncToGenerator(f93664) };
let AssetRegistry = AssetRegistry_mod;
const result = size.fileFinishedImporting("modules/emoji_terms/EmojiTermsImporter.native.js");

export const emojiTermsImporter = obj;
