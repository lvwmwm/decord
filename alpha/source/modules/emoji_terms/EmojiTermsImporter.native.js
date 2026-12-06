// Module ID: 6071
// Function ID: 6072
// Name: EmojiTermsImporter
// Dependencies: [5, 1117, 6072, 6073, 6074, 6075, 6076, 6077, 6078, 6079, 6080, 6081, 6082, 6083, 6084, 6085, 6086, 6087, 6088, 6089, 6090, 6091, 6092, 6093, 6094, 6095, 6096, 6097, 6098, 6099, 6100, 2]

// Module 6071 (EmojiTermsImporter)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import "AssetRegistry";
import AssetRegistry_mod from "AssetRegistry" /* 6100 */;
import size from "module_2" /* 2 */;

let c2, c3;

const f90898 = async (arg0, value) => {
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
let obj = { bg: _asyncToGenerator(f90898), cs: _asyncToGenerator(f90898), da: _asyncToGenerator(f90898), de: _asyncToGenerator(f90898), el: _asyncToGenerator(f90898), "en-US": _asyncToGenerator(f90898), "es-ES": _asyncToGenerator(f90898), "es-419": _asyncToGenerator(f90898), fi: _asyncToGenerator(f90898), fr: _asyncToGenerator(f90898), hr: _asyncToGenerator(f90898), hu: _asyncToGenerator(f90898), it: _asyncToGenerator(f90898), ja: _asyncToGenerator(f90898), ko: _asyncToGenerator(f90898), lt: _asyncToGenerator(f90898), nl: _asyncToGenerator(f90898), no: _asyncToGenerator(f90898), pl: _asyncToGenerator(f90898), "pt-BR": _asyncToGenerator(f90898), ro: _asyncToGenerator(f90898), ru: _asyncToGenerator(f90898), "sv-SE": _asyncToGenerator(f90898), th: _asyncToGenerator(f90898), tr: _asyncToGenerator(f90898), uk: _asyncToGenerator(f90898), vi: _asyncToGenerator(f90898), "zh-CN": _asyncToGenerator(f90898), hi: _asyncToGenerator(f90898) };
let AssetRegistry = AssetRegistry_mod;
const result = size.fileFinishedImporting("modules/emoji_terms/EmojiTermsImporter.native.js");

export const emojiTermsImporter = obj;
