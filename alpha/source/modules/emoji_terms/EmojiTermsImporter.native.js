// Module ID: 6221
// Function ID: 6222
// Name: EmojiTermsImporter
// Dependencies: [5, 1118, 6222, 6223, 6224, 6225, 6226, 6227, 6228, 6229, 6230, 6231, 6232, 6233, 6234, 6235, 6236, 6237, 6238, 6239, 6240, 6241, 6242, 6243, 6244, 6245, 6246, 6247, 6248, 6249, 6250, 2]

// Module 6221 (EmojiTermsImporter)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import "AssetRegistry";
import AssetRegistry_mod from "AssetRegistry" /* 6250 */;
import size from "module_2" /* 2 */;

let c2, c3;

const f92894 = async (arg0, value) => {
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
let obj = { bg: _asyncToGenerator(f92894), cs: _asyncToGenerator(f92894), da: _asyncToGenerator(f92894), de: _asyncToGenerator(f92894), el: _asyncToGenerator(f92894), "en-US": _asyncToGenerator(f92894), "es-ES": _asyncToGenerator(f92894), "es-419": _asyncToGenerator(f92894), fi: _asyncToGenerator(f92894), fr: _asyncToGenerator(f92894), hr: _asyncToGenerator(f92894), hu: _asyncToGenerator(f92894), it: _asyncToGenerator(f92894), ja: _asyncToGenerator(f92894), ko: _asyncToGenerator(f92894), lt: _asyncToGenerator(f92894), nl: _asyncToGenerator(f92894), no: _asyncToGenerator(f92894), pl: _asyncToGenerator(f92894), "pt-BR": _asyncToGenerator(f92894), ro: _asyncToGenerator(f92894), ru: _asyncToGenerator(f92894), "sv-SE": _asyncToGenerator(f92894), th: _asyncToGenerator(f92894), tr: _asyncToGenerator(f92894), uk: _asyncToGenerator(f92894), vi: _asyncToGenerator(f92894), "zh-CN": _asyncToGenerator(f92894), hi: _asyncToGenerator(f92894) };
let AssetRegistry = AssetRegistry_mod;
const result = size.fileFinishedImporting("modules/emoji_terms/EmojiTermsImporter.native.js");

export const emojiTermsImporter = obj;
