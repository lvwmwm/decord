// Module ID: 6126
// Function ID: 6127
// Name: EmojiTermsImporter
// Dependencies: [5, 1117, 6127, 6128, 6129, 6130, 6131, 6132, 6133, 6134, 6135, 6136, 6137, 6138, 6139, 6140, 6141, 6142, 6143, 6144, 6145, 6146, 6147, 6148, 6149, 6150, 6151, 6152, 6153, 6154, 6155, 2]

// Module 6126 (EmojiTermsImporter)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import "AssetRegistry";
import AssetRegistry_mod from "AssetRegistry" /* 6155 */;
import size from "module_2" /* 2 */;

let c2, c3;

const f92017 = async (arg0, value) => {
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
      return { value: "JSON", done: "JSON" };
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
let obj = { bg: _asyncToGenerator(f92017), cs: _asyncToGenerator(f92017), da: _asyncToGenerator(f92017), de: _asyncToGenerator(f92017), el: _asyncToGenerator(f92017), "en-US": _asyncToGenerator(f92017), "es-ES": _asyncToGenerator(f92017), "es-419": _asyncToGenerator(f92017), fi: _asyncToGenerator(f92017), fr: _asyncToGenerator(f92017), hr: _asyncToGenerator(f92017), hu: _asyncToGenerator(f92017), it: _asyncToGenerator(f92017), ja: _asyncToGenerator(f92017), ko: _asyncToGenerator(f92017), lt: _asyncToGenerator(f92017), nl: _asyncToGenerator(f92017), no: _asyncToGenerator(f92017), pl: _asyncToGenerator(f92017), "pt-BR": _asyncToGenerator(f92017), ro: _asyncToGenerator(f92017), ru: _asyncToGenerator(f92017), "sv-SE": _asyncToGenerator(f92017), th: _asyncToGenerator(f92017), tr: _asyncToGenerator(f92017), uk: _asyncToGenerator(f92017), vi: _asyncToGenerator(f92017), "zh-CN": _asyncToGenerator(f92017), hi: _asyncToGenerator(f92017) };
let AssetRegistry = AssetRegistry_mod;
const result = size.fileFinishedImporting("modules/emoji_terms/EmojiTermsImporter.native.js");

export const emojiTermsImporter = obj;
