// Module ID: 6949
// Function ID: 6950
// Name: EmojiTermsImporter
// Dependencies: [5, 1116, 6950, 6951, 6952, 6953, 6954, 6955, 6956, 6957, 6958, 6959, 6960, 6961, 6962, 6963, 6964, 6965, 6966, 6967, 6968, 6969, 6970, 6971, 6972, 6973, 6974, 6975, 6976, 6977, 6978, 2]

// Module 6949 (EmojiTermsImporter)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import "AssetRegistry";
import AssetRegistry_mod from "AssetRegistry" /* 6978 */;
import size from "module_2" /* 2 */;

let c2, c3;

const f90845 = async (arg0, value) => {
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
let obj = { bg: _asyncToGenerator(f90845), cs: _asyncToGenerator(f90845), da: _asyncToGenerator(f90845), de: _asyncToGenerator(f90845), el: _asyncToGenerator(f90845), "en-US": _asyncToGenerator(f90845), "es-ES": _asyncToGenerator(f90845), "es-419": _asyncToGenerator(f90845), fi: _asyncToGenerator(f90845), fr: _asyncToGenerator(f90845), hr: _asyncToGenerator(f90845), hu: _asyncToGenerator(f90845), it: _asyncToGenerator(f90845), ja: _asyncToGenerator(f90845), ko: _asyncToGenerator(f90845), lt: _asyncToGenerator(f90845), nl: _asyncToGenerator(f90845), no: _asyncToGenerator(f90845), pl: _asyncToGenerator(f90845), "pt-BR": _asyncToGenerator(f90845), ro: _asyncToGenerator(f90845), ru: _asyncToGenerator(f90845), "sv-SE": _asyncToGenerator(f90845), th: _asyncToGenerator(f90845), tr: _asyncToGenerator(f90845), uk: _asyncToGenerator(f90845), vi: _asyncToGenerator(f90845), "zh-CN": _asyncToGenerator(f90845), hi: _asyncToGenerator(f90845) };
let AssetRegistry = AssetRegistry_mod;
const result = size.fileFinishedImporting("modules/emoji_terms/EmojiTermsImporter.native.js");

export const emojiTermsImporter = obj;
