// Module ID: 9871
// Function ID: 9872
// Name: nitro_perk_card
// Dependencies: [32, 1199, 9837, 9839, 9841, 2]

// Module 9871 (nitro_perk_card)
import _mod1199 from "module_1199" /* 1199 */;
import localized_string from "localized_string" /* 9837 */;
import cta_button from "cta_button" /* 9839 */;
import theme_aware_asset from "theme_aware_asset" /* 9841 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let internalBinaryWrite, internalBinaryWrite2, internalBinaryWrite3, internalBinaryWrite4, internalBinaryWrite5, internalBinaryWrite6;

let tmp;
const T2 = function T() {
  return localized_string.LocalizedString;
};
const T3 = function T() {
  return localized_string.LocalizedString;
};
const T4 = function T() {
  return cta_button.CTAButton;
};
const T5 = function T() {
  return theme_aware_asset.ThemeAwareAsset;
};
const T6 = function T() {
  return theme_aware_asset.ThemeAwareAsset;
};
const T7 = function T() {
  return theme_aware_asset.ThemeAwareAsset;
};
const NitroPerkCardPlacement = { UNSPECIFIED: 0, [0]: "UNSPECIFIED", MARKETING_PAGE: 1, [1]: "MARKETING_PAGE", NITRO_HOME: 2, [2]: "NITRO_HOME" };
let obj2 = { UNSPECIFIED: 0, [0]: "UNSPECIFIED", REWARDS: 1, [1]: "REWARDS", BANNER: 2, [2]: "BANNER", WHATS_NEW: 3, [3]: "WHATS_NEW" };
const MessageType = _mod1199.MessageType;
class NitroPerkCard$Type extends MessageType {
  constructor() {
    let items = [, , , , , , , , , , ];
    const obj = { no: 1, name: "header_localized", kind: "message", T: T2 };
    items[0] = obj;
    items[1] = { no: 2, name: "header", kind: "scalar", T: 9 };
    items[2] = { no: 3, name: "description_localized", kind: "message", T: T3 };
    items[3] = { no: 4, name: "description", kind: "scalar", T: 9 };
    items[4] = { no: 5, name: "button", kind: "message", T: T4 };
    items[5] = { no: 6, name: "background", kind: "message", T: T5 };
    items[6] = { no: 7, name: "foreground", kind: "message", T: T6 };
    items[7] = { no: 8, name: "third_party_logo", kind: "message", T: T7 };
    obj2 = { no: 9, name: "placements", kind: "enum", repeat: 1, T };
    class T {
      constructor() {
        const items = ["discord_protos.premium_marketing.v1.NitroPerkCardPlacement", NitroPerkCardPlacement, "NITRO_PERK_CARD_PLACEMENT_"];
        return items;
      }
    }
    items[8] = obj2;
    items[9] = { no: 10, name: "position", kind: "scalar", T: 13 };
    items[10] = {
      no: 11,
      name: "nitro_home_section",
      kind: "enum",
      T() {
        const items = ["discord_protos.premium_marketing.v1.NitroPerkCardNitroHomeSection", obj2, "NITRO_PERK_CARD_NITRO_HOME_SECTION_"];
        return items;
      }
    };
    const tmp2 = new tmp("discord_protos.premium_marketing.v1.NitroPerkCard", items, T);
    return tmp2;
  }
  create(partialSettings) {
    const obj = { header: "", description: "", placements: [], position: 0, nitroHomeSection: 0 };
    const _Object = Object;
    obj2 = { enumerable: false, value: this };
    _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, obj2);
    if (undefined !== partialSettings) {
      const tmpResult = _mod1199;
      const result = tmpResult.reflectionMergePartial(this, obj, partialSettings);
    }
    return obj;
  }
  internalBinaryRead(pos, arg1, arg2, arg3) {
    const self = this;
    let obj = arg3;
    if (arg3 == null) {
      obj = self.create();
    }
    if (pos.pos < pos.pos + arg1) {
      [r10019, r10020] = pos.tag();
      _slicedToArray(pos.tag(), 2);
    }
    return obj;
  }
  internalBinaryWrite(headerLocalized, tag, writeUnknownFields) {
    let length;
    if (headerLocalized.headerLocalized) {
      const LocalizedString = localized_string.LocalizedString;
      internalBinaryWrite = LocalizedString.internalBinaryWrite;
      headerLocalized = headerLocalized.headerLocalized;
      const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
      const internalBinaryWriteResult = internalBinaryWrite(headerLocalized, tagResult.fork(), writeUnknownFields);
      const joined = internalBinaryWriteResult.join();
    }
    if ("" !== headerLocalized.header) {
      const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
      tagResult1.string(headerLocalized.header);
    }
    if (headerLocalized.descriptionLocalized) {
      const LocalizedString2 = localized_string.LocalizedString;
      internalBinaryWrite2 = LocalizedString2.internalBinaryWrite;
      const descriptionLocalized = headerLocalized.descriptionLocalized;
      const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
      const internalBinaryWrite2Result = internalBinaryWrite2(descriptionLocalized, tagResult2.fork(), writeUnknownFields);
      const joined1 = internalBinaryWrite2Result.join();
    }
    if ("" !== headerLocalized.description) {
      const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
      tagResult3.string(headerLocalized.description);
    }
    if (headerLocalized.button) {
      const CTAButton = cta_button.CTAButton;
      internalBinaryWrite3 = CTAButton.internalBinaryWrite;
      const button = headerLocalized.button;
      const tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
      const internalBinaryWrite3Result = internalBinaryWrite3(button, tagResult4.fork(), writeUnknownFields);
      const joined2 = internalBinaryWrite3Result.join();
    }
    if (headerLocalized.background) {
      const ThemeAwareAsset = theme_aware_asset.ThemeAwareAsset;
      internalBinaryWrite4 = ThemeAwareAsset.internalBinaryWrite;
      const background = headerLocalized.background;
      const tagResult5 = tag.tag(6, _mod1199.WireType.LengthDelimited);
      const internalBinaryWrite4Result = internalBinaryWrite4(background, tagResult5.fork(), writeUnknownFields);
      const joined3 = internalBinaryWrite4Result.join();
    }
    if (headerLocalized.foreground) {
      const ThemeAwareAsset2 = theme_aware_asset.ThemeAwareAsset;
      internalBinaryWrite5 = ThemeAwareAsset2.internalBinaryWrite;
      const foreground = headerLocalized.foreground;
      const tagResult6 = tag.tag(7, _mod1199.WireType.LengthDelimited);
      const internalBinaryWrite5Result = internalBinaryWrite5(foreground, tagResult6.fork(), writeUnknownFields);
      const joined4 = internalBinaryWrite5Result.join();
    }
    if (headerLocalized.thirdPartyLogo) {
      const ThemeAwareAsset3 = theme_aware_asset.ThemeAwareAsset;
      internalBinaryWrite6 = ThemeAwareAsset3.internalBinaryWrite;
      const thirdPartyLogo = headerLocalized.thirdPartyLogo;
      const tagResult7 = tag.tag(8, _mod1199.WireType.LengthDelimited);
      const internalBinaryWrite6Result = internalBinaryWrite6(thirdPartyLogo, tagResult7.fork(), writeUnknownFields);
      const joined5 = internalBinaryWrite6Result.join();
    }
    if (headerLocalized.placements.length) {
      const tagResult8 = tag.tag(9, _mod1199.WireType.LengthDelimited);
      tagResult8.fork();
      let num10 = 0;
      if (0 < headerLocalized.placements.length) {
        do {
          let int32Result = tag.int32(headerLocalized.placements[num10]);
          num10 = num10 + 1;
          length = headerLocalized.placements.length;
        } while (num10 < length);
      }
      const joined6 = tag.join();
    }
    if (0 !== headerLocalized.position) {
      const tagResult9 = tag.tag(10, _mod1199.WireType.Varint);
      tagResult9.uint32(headerLocalized.position);
    }
    if (0 !== headerLocalized.nitroHomeSection) {
      const tagResult10 = tag.tag(11, _mod1199.WireType.Varint);
      tagResult10.int32(headerLocalized.nitroHomeSection);
    }
    let onWrite = writeUnknownFields.writeUnknownFields;
    if (false !== onWrite) {
      if (1 == onWrite) {
        onWrite = _mod1199.UnknownFieldHandler.onWrite;
      }
      const self = this;
      onWrite(this.typeName, headerLocalized, tag);
    }
    return tag;
  }
}
const prototype = NitroPerkCard$Type.prototype;
let items = [, , , , , , , , , , ];
const obj3 = { no: 1, name: "header_localized", kind: "message", T: T2 };
items[0] = obj3;
items[1] = { no: 2, name: "header", kind: "scalar", T: 9 };
items[2] = { no: 3, name: "description_localized", kind: "message", T: T3 };
items[3] = { no: 4, name: "description", kind: "scalar", T: 9 };
items[4] = { no: 5, name: "button", kind: "message", T: T4 };
items[5] = { no: 6, name: "background", kind: "message", T: T5 };
items[6] = { no: 7, name: "foreground", kind: "message", T: T6 };
items[7] = { no: 8, name: "third_party_logo", kind: "message", T: T7 };
const obj4 = { no: 9, name: "placements", kind: "enum", repeat: 1, T };
class T {
  constructor() {
    const items = ["discord_protos.premium_marketing.v1.NitroPerkCardPlacement", NitroPerkCardPlacement, "NITRO_PERK_CARD_PLACEMENT_"];
    return items;
  }
}
items[8] = obj4;
items[9] = { no: 10, name: "position", kind: "scalar", T: 13 };
items[10] = {
  no: 11,
  name: "nitro_home_section",
  kind: "enum",
  T() {
    const items = ["discord_protos.premium_marketing.v1.NitroPerkCardNitroHomeSection", obj2, "NITRO_PERK_CARD_NITRO_HOME_SECTION_"];
    return items;
  }
};
const prototype1 = new prototype("discord_protos.premium_marketing.v1.NitroPerkCard", items, tmp, T, NitroPerkCard$Type, prototype, items, require, dependencyMap, NitroPerkCardPlacement, obj2, this);
let result = size.fileFinishedImporting("../discord_common/js/packages/protos/discord_protos/premium_marketing/v1/nitro_perk_card.tsx");

export { NitroPerkCardPlacement };
export const NitroPerkCardNitroHomeSection = obj2;
export const NitroPerkCard = prototype1;
