// Module ID: 6892
// Function ID: 6893
// Name: EmojiTermsImporter
// Dependencies: [5, 1116, 6893, 6894, 6895, 6896, 6897, 6898, 6899, 6900, 6901, 6902, 6903, 6904, 6905, 6906, 6907, 6908, 6909, 6910, 6911, 6912, 6913, 6914, 6915, 6916, 6917, 6918, 6919, 6920, 6921, 2]

// Module 6892 (EmojiTermsImporter)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import "AssetRegistry";
import AssetRegistry_mod from "AssetRegistry" /* 6921 */;
import size from "module_2" /* 2 */;

let c2, c3;

const f90634 = async (arg0, value) => {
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
let obj = { bg: _asyncToGenerator(f90634), cs: _asyncToGenerator(f90634), da: _asyncToGenerator(f90634), de: _asyncToGenerator(f90634), el: _asyncToGenerator(f90634), "en-US": _asyncToGenerator(f90634), "es-ES": _asyncToGenerator(f90634), "es-419": _asyncToGenerator(f90634), fi: _asyncToGenerator(f90634), fr: _asyncToGenerator(f90634), hr: _asyncToGenerator(f90634), hu: _asyncToGenerator(f90634), it: _asyncToGenerator(f90634), ja: _asyncToGenerator(f90634), ko: _asyncToGenerator(f90634), lt: _asyncToGenerator(f90634), nl: _asyncToGenerator(f90634), no: _asyncToGenerator(f90634), pl: _asyncToGenerator(f90634), "pt-BR": _asyncToGenerator(f90634), ro: _asyncToGenerator(f90634), ru: _asyncToGenerator(f90634), "sv-SE": _asyncToGenerator(f90634), th: _asyncToGenerator(f90634), tr: _asyncToGenerator(f90634), uk: _asyncToGenerator(f90634), vi: _asyncToGenerator(f90634), "zh-CN": _asyncToGenerator(f90634), hi: _asyncToGenerator(f90634) };
let AssetRegistry = AssetRegistry_mod;
const result = size.fileFinishedImporting("modules/emoji_terms/EmojiTermsImporter.native.js");

export const emojiTermsImporter = obj;
