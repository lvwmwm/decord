// Module ID: 6098
// Function ID: 6099
// Name: EmojiTermsImporter
// Dependencies: [5, 1117, 6099, 6100, 6101, 6102, 6103, 6104, 6105, 6106, 6107, 6108, 6109, 6110, 6111, 6112, 6113, 6114, 6115, 6116, 6117, 6118, 6119, 6120, 6121, 6122, 6123, 6124, 6125, 6126, 6127, 2]

// Module 6098 (EmojiTermsImporter)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import "AssetRegistry";
import AssetRegistry_mod from "AssetRegistry" /* 6127 */;
import size from "module_2" /* 2 */;

let c2, c3;

const f91761 = async (arg0, value) => {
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
let obj = { bg: _asyncToGenerator(f91761), cs: _asyncToGenerator(f91761), da: _asyncToGenerator(f91761), de: _asyncToGenerator(f91761), el: _asyncToGenerator(f91761), "en-US": _asyncToGenerator(f91761), "es-ES": _asyncToGenerator(f91761), "es-419": _asyncToGenerator(f91761), fi: _asyncToGenerator(f91761), fr: _asyncToGenerator(f91761), hr: _asyncToGenerator(f91761), hu: _asyncToGenerator(f91761), it: _asyncToGenerator(f91761), ja: _asyncToGenerator(f91761), ko: _asyncToGenerator(f91761), lt: _asyncToGenerator(f91761), nl: _asyncToGenerator(f91761), no: _asyncToGenerator(f91761), pl: _asyncToGenerator(f91761), "pt-BR": _asyncToGenerator(f91761), ro: _asyncToGenerator(f91761), ru: _asyncToGenerator(f91761), "sv-SE": _asyncToGenerator(f91761), th: _asyncToGenerator(f91761), tr: _asyncToGenerator(f91761), uk: _asyncToGenerator(f91761), vi: _asyncToGenerator(f91761), "zh-CN": _asyncToGenerator(f91761), hi: _asyncToGenerator(f91761) };
let AssetRegistry = AssetRegistry_mod;
const result = size.fileFinishedImporting("modules/emoji_terms/EmojiTermsImporter.native.js");

export const emojiTermsImporter = obj;
