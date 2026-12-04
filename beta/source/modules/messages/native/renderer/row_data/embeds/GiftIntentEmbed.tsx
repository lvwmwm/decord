// Module ID: 14507
// Function ID: 14508
// Name: GiftIntentEmbed
// Dependencies: [12087, 1388, 1390, 5101, 575, 1112, 11379, 5157, 8879, 5790, 11368, 10884, 2]
// Exports: createGiftIntentEmbed

// Module 14507 (GiftIntentEmbed)
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1112 */;
import PremiumConstants from "PremiumConstants" /* 1390 */;
import UserUtilsDefault from "UserUtils" /* 5157 */;
import AssetRegistryDefault from "AssetRegistry" /* 5790 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8879 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10884 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 11368 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 11379 */;
import PremiumGiftingIntentStore from "PremiumGiftingIntentStore" /* 12087 */;
import UserStore from "UserStore" /* 1388 */;
import createStyles from "createStyles" /* 5101 */;
import size from "module_2" /* 2 */;

const GiftIntentType = PremiumConstants.GiftIntentType;
let obj = { headerTextColor: nativeDefault.colors.TEXT_STRONG, subHeaderTextColor: nativeDefault.colors.TEXT_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderColor: nativeDefault.colors.BORDER_MUTED };
let closure_6 = createStyles.createNativeStyleProperties(obj);
const result = size.fileFinishedImporting("modules/messages/native/renderer/row_data/embeds/GiftIntentEmbed.tsx");

export function createGiftIntentEmbed(message, theme) {
  let giftIntentType;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let obj3;
  let obj5;
  let obj6;
  let obj7;
  let recipientUserId;
  const giftingPrompt = message.giftingPrompt;
  if (null == giftingPrompt) {
    return null;
  } else {
    ({ giftIntentType, recipientUserId } = giftingPrompt);
    const user = UserStore.getUser(recipientUserId);
    const obj8 = UserStore;
    if (null == user) {
      return null;
    } else {
      let tmp;
      const obj10 = UserUtilsDefault;
      const name = obj10.getName(user);
      if (GiftIntentType.FRIEND_ANNIVERSARY === giftIntentType) {
        const obj = { headerText: intl.string(intl5.t.CeQIwZ), subHeaderParts: items };
        intl = intl5.intl;
        const obj2 = { text: intl2.formatToPlainString(intl5.t.PpG27s, obj3) };
        intl2 = intl5.intl;
        items = [obj2];
        tmp = obj;
        obj3 = { numberOfYears: tmp12 };
      } else {
        tmp = null;
        if (tmp13.UNSPECIFIED !== giftIntentType) {
          const obj11 = PremiumGiftingUtils;
          obj11.unhandledGiftIntent(giftIntentType);
          tmp = null;
        }
      }
      if (null == tmp) {
        return null;
      } else {
        const currentUser = obj8.getCurrentUser();
        const _HermesInternal2 = HermesInternal;
        let combined1;
        const combined = "" + user.getAvatarURL(undefined, 40);
        if (null != currentUser) {
          const _HermesInternal = HermesInternal;
          combined1 = "" + currentUser.getAvatarURL(undefined, 40);
        }
        ({ headerText: obj4.headerText, subHeaderParts: obj4.subHeaderParts } = tmp);
        const obj9 = { recipientAvatarUrl: combined, currentUserAvatarUrl: combined1, recipientName: name, headerText: null, subHeaderParts: null, recipientUserId, giftIntentType, headerTextColor: null, subHeaderTextColor: null, backgroundColor: null, borderColor: null, subHeaderIconUrl: obj5.getAssetUriForEmbed(AssetRegistryDefault), primaryCtaLabel: intl3.string(intl5.t.ilhtIa), primaryCtaIconUrl: obj6.getAssetUriForEmbed(AssetRegistryDefault3), secondaryCtaIconUrl: obj7.getAssetUriForEmbed(AssetRegistryDefault2), secondaryCtaAccessibilityLabel: intl4.string(intl5.t.I5gL2H) };
        ({ headerTextColor: obj4.headerTextColor, subHeaderTextColor: obj4.subHeaderTextColor, backgroundColor: obj4.backgroundColor, borderColor: obj4.borderColor } = closure_6(theme));
        closure_6(theme);
        obj5 = renderer_EmbedUtils;
        intl3 = intl5.intl;
        obj6 = renderer_EmbedUtils;
        obj7 = renderer_EmbedUtils;
        intl4 = intl5.intl;
        return obj9;
      }
    }
  }
}
