// Module ID: 6072
// Function ID: 6073
// Name: EmojiTermsImporter
// Dependencies: [5, 1117, 6073, 6074, 6075, 6076, 6077, 6078, 6079, 6080, 6081, 6082, 6083, 6084, 6085, 6086, 6087, 6088, 6089, 6090, 6091, 6092, 6093, 6094, 6095, 6096, 6097, 6098, 6099, 6100, 6101, 2]

// Module 6072 (EmojiTermsImporter)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import "AssetRegistry";
import AssetRegistry_mod from "AssetRegistry" /* 6101 */;
import size from "module_2" /* 2 */;

let c2, c3;

const f90959 = async (arg0, value) => {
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
let obj = { bg: _asyncToGenerator(f90959), cs: _asyncToGenerator(f90959), da: _asyncToGenerator(f90959), de: _asyncToGenerator(f90959), el: _asyncToGenerator(f90959), "en-US": _asyncToGenerator(f90959), "es-ES": _asyncToGenerator(f90959), "es-419": _asyncToGenerator(f90959), fi: _asyncToGenerator(f90959), fr: _asyncToGenerator(f90959), hr: _asyncToGenerator(f90959), hu: _asyncToGenerator(f90959), it: _asyncToGenerator(f90959), ja: _asyncToGenerator(f90959), ko: _asyncToGenerator(f90959), lt: _asyncToGenerator(f90959), nl: _asyncToGenerator(f90959), no: _asyncToGenerator(f90959), pl: _asyncToGenerator(f90959), "pt-BR": _asyncToGenerator(f90959), ro: _asyncToGenerator(f90959), ru: _asyncToGenerator(f90959), "sv-SE": _asyncToGenerator(f90959), th: _asyncToGenerator(f90959), tr: _asyncToGenerator(f90959), uk: _asyncToGenerator(f90959), vi: _asyncToGenerator(f90959), "zh-CN": _asyncToGenerator(f90959), hi: _asyncToGenerator(f90959) };
let AssetRegistry = AssetRegistry_mod;
const result = size.fileFinishedImporting("modules/emoji_terms/EmojiTermsImporter.native.js");

export const emojiTermsImporter = obj;
