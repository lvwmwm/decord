// Module ID: 8565
// Function ID: 8566
// Name: ReferralTrialEmbed
// Dependencies: [5038, 1389, 2184, 6006, 5989, 1071, 1391, 5189, 575, 8553, 8386, 8566, 1113, 8567, 5245, 2179, 8555, 2194, 1630, 8550, 2]
// Exports: createReferralTrialEmbedRedeemable

// Module 8565 (ReferralTrialEmbed)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl12 from "intl" /* 1113 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import MetaQuestUtils from "MetaQuestUtils" /* 1630 */;
import PremiumUtils from "PremiumUtils" /* 2179 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2194 */;
import createStyles from "createStyles" /* 5189 */;
import UserUtilsDefault from "UserUtils" /* 5245 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8386 */;
import AssetRegistryDefault from "AssetRegistry" /* 8550 */;
import ReferralProgramUtils from "ReferralProgramUtils" /* 8555 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 8566 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 8567 */;
import ChannelStore from "ChannelStore" /* 5038 */;
import UserStore from "UserStore" /* 1389 */;
import SubscriptionStore from "SubscriptionStore" /* 2184 */;
import UserOfferStore from "UserOfferStore" /* 6006 */;
import IAPStore from "IAPStore" /* 5989 */;
import size from "module_2" /* 2 */;

const PremiumUtilsDefault = PremiumUtils;

const HelpdeskArticles = Constants.HelpdeskArticles;
let closure_9 = PremiumConstants.PREMIUM_TIER_2_REFERRAL_TRIAL_ID;
const result = size.fileFinishedImporting("modules/messages/native/renderer/row_data/embeds/ReferralTrialEmbed.tsx");

export function createReferralTrialEmbedRedeemable(message, theme, id, relevantUserTrialOffer) {
  let acceptLabelColor;
  let backgroundColor;
  let bodyTextColor;
  let footerTextColor;
  let formatToPlainStringResult1;
  let headerTextColor;
  let intervalCount;
  let intl10;
  let intl8;
  let intl9;
  let obj13;
  let obj15;
  let obj8;
  let stringResult;
  let subTextColor;
  let titleColor;
  let tmp45Result;
  let tmp45Result6;
  let tmp45Result9;
  let tmp48Result10;
  let tmp48Result8;
  let tmp48Result9;
  if (null != message.author) {
    const obj2 = { headerTextColor: nativeDefault.colors.WHITE, titleColor: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY, bodyTextColor: nativeDefault.colors.TEXT_DEFAULT, footerTextColor: nativeDefault.colors.TEXT_MUTED, subTextColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL, acceptLabelColor: nativeDefault.colors.WHITE };
    const createNativeStyleProperties = createStyles.createNativeStyleProperties;
    createStyles;
    const tmp49 = createNativeStyleProperties(obj2)(theme);
    ({ titleColor, bodyTextColor, backgroundColor } = tmp49);
    ({ headerTextColor, footerTextColor, subTextColor, acceptLabelColor } = tmp49);
    const channel = ChannelStore.getChannel(message.getChannelId());
    if (null != channel) {
      if (channel.isDM()) {
        const obj = { backgroundColor, borderColor: backgroundColor, thumbnailCornerRadius: 3, headerLogoUrl: tmp45Result.getAssetUriForEmbed(AssetRegistryDefault2), headerText: stringResult.toLocaleLowerCase(), headerColor: headerTextColor, thumbnailUrl: tmp45Result6.getAssetUriForEmbed(AssetRegistryDefault3) };
        tmp45Result = renderer_EmbedUtils;
        const intl = tmp45(1113).intl;
        stringResult = intl.string(intl12.t.gtNqJQ);
        let userId;
        const getUser = UserStore.getUser;
        const tmp2 = UserStore;
        tmp45Result6 = renderer_EmbedUtils;
        if (relevantUserTrialOffer != null) {
          userId = relevantUserTrialOffer.userId;
        }
        const user = getUser(userId);
        let referrerId;
        const getUser2 = tmp2.getUser;
        if (relevantUserTrialOffer != null) {
          referrerId = relevantUserTrialOffer.referrerId;
        }
        const user2 = getUser2(referrerId);
        if (null != user) {
          if (null != user2) {
            const tmp48Result = UserUtilsDefault;
            const name = tmp48Result.getName(user2);
            id = user2.id;
            const tmp48Result6 = UserUtilsDefault;
            const name1 = tmp48Result6.getName(user);
            const intl11 = tmp45(1113).intl;
            const obj3 = { senderUserName: name, recipientUserName: name1 };
            const formatToPlainStringResult = intl11.formatToPlainString(intl12.t.IiWKwg, obj3);
            if (null == relevantUserTrialOffer) {
              const obj4 = { titleText: formatToPlainStringResult, titleColor, bodyText: intl9.string(intl12.t.eEz1N5), bodyTextColor, canBeAccepted: false };
              const merged = Object.assign(obj);
              intl9 = tmp45(1113).intl;
              return obj4;
            } else {
              let replaced;
              let tmp16;
              let formatToPartsResult;
              const userTrialOffer = UserOfferStore.getUserTrialOffer(closure_9);
              const offerIds = IAPStore.getOfferIds();
              const _Object = Object;
              const values = Object.values(tmp45(8553).TrialIdToProductOfferId[closure_9]);
              let id1;
              const id2 = relevantUserTrialOffer.id;
              const everyResult = values.every((item) => set.has(item));
              if (userTrialOffer != null) {
                id1 = userTrialOffer.id;
              }
              const tmp48Result7 = PremiumUtilsDefault;
              const isPremiumResult = tmp48Result7.isPremium(user);
              let tmp11 = isPremiumResult;
              if (!tmp11) {
                tmp11 = isPremiumResult;
                if (user.id === id) {
                  tmp11 = null != SubscriptionStore.getPremiumTypeSubscription();
                }
              }
              const hasExpired = relevantUserTrialOffer.hasExpired;
              const tmp14 = null == relevantUserTrialOffer.expiresAt || hasExpired || tmp11 || null != relevantUserTrialOffer.redeemedAt;
              if (!tmp14) {
                const expiresAt = relevantUserTrialOffer.expiresAt;
                const tmp45Result7 = ReferralProgramUtils;
                const referralTrialOfferExpirationCopy = tmp45Result7.getReferralTrialOfferExpirationCopy(expiresAt.getTime());
                const intl2 = tmp45(1113).intl;
                const formatToPlainString = intl2.formatToPlainString;
                const uj94C5 = tmp45(1113).t.uj94C5;
                const subscriptionTrial = relevantUserTrialOffer.subscriptionTrial;
                let interval;
                const formatIntervalDuration = PremiumUtils.formatIntervalDuration;
                PremiumUtils;
                if (subscriptionTrial != null) {
                  interval = subscriptionTrial.interval;
                }
                const subscriptionTrial2 = relevantUserTrialOffer.subscriptionTrial;
                const obj5 = { intervalType: interval, intervalCount };
                intervalCount = undefined;
                if (subscriptionTrial2 != null) {
                  intervalCount = subscriptionTrial2.intervalCount;
                }
                const obj6 = { duration: formatIntervalDuration(obj5) };
                const str = formatToPlainString(uj94C5, obj6);
                replaced = str.replace(/\*/g, "");
                tmp16 = referralTrialOfferExpirationCopy;
              }
              if (tmp11) {
                if (id !== id) {
                  if (null == relevantUserTrialOffer.redeemedAt) {
                    const intl3 = tmp45(1113).intl;
                    const formatToParts = intl3.formatToParts;
                    const obj7 = { helpdeskArticle: obj8 };
                    obj8 = { action: "bindOpenUrl", url: tmp48Result8.getArticleURL(HelpdeskArticles.REFERRAL_PROGRAM) };
                    const LwCwT9 = tmp45(1113).t.LwCwT9;
                    tmp48Result8 = HelpdeskUtilsDefault;
                    formatToPartsResult = formatToParts(LwCwT9, obj7);
                  }
                  const obj9 = { titleText: formatToPlainStringResult, titleColor, bodyText: formatToPlainStringResult1, structuredBodyText: formatToPartsResult, bodyTextColor, subText: tmp16, subTextColor, canBeAccepted: !hasExpired && !tmp11 && (id2 === id1 && everyResult) && id !== id };
                  const merged1 = Object.assign(obj);
                  let tmp34 = obj9;
                  if (!hasExpired && !tmp11 && (id2 === id1 && everyResult) && id !== id) {
                    const obj10 = { footerText: replaced, footerTextColor, canBeAccepted: !hasExpired && !tmp11 && (id2 === id1 && everyResult) && id !== id, acceptLabelText: intl8.string(intl12.t.bXTClc), acceptLabelColor, acceptLabelIconUrl: tmp45Result9.getAssetUriForEmbed(AssetRegistryDefault) };
                    const merged2 = Object.assign(obj9);
                    intl8 = tmp45(1113).intl;
                    tmp34 = obj10;
                    tmp45Result9 = renderer_EmbedUtils;
                  }
                  return tmp34;
                }
              }
              if (tmp11) {
                const intl7 = tmp45(1113).intl;
                const obj11 = { username: name1 };
                formatToPlainStringResult1 = intl7.formatToPlainString(tmp45(1113).t["Mptau/"], obj11);
              } else {
                if (hasExpired) {
                  if (null == relevantUserTrialOffer.redeemedAt) {
                    const intl4 = tmp45(1113).intl;
                    formatToPlainStringResult1 = intl4.string(tmp45(1113).t["9SNdf4"]);
                  }
                }
                if (!(id2 === id1 && everyResult)) {
                  if (null == relevantUserTrialOffer.redeemedAt) {
                    let formatToParts2Result;
                    if (id !== id) {
                      const intl5 = tmp45(1113).intl;
                      const formatToParts2 = intl5.formatToParts;
                      const tmp45Result10 = MetaQuestUtils;
                      const isMetaQuestResult = tmp45Result10.isMetaQuest();
                      const t = tmp45(1113).t;
                      const obj12 = { helpdeskArticle: obj13 };
                      obj13 = { action: "bindOpenUrl", url: tmp48Result9.getArticleURL(HelpdeskArticles.REFERRAL_PROGRAM) };
                      const tmp26 = isMetaQuestResult ? t.yqX4Dr : t["7O7Zg3"];
                      tmp48Result9 = HelpdeskUtilsDefault;
                      formatToParts2Result = formatToParts2(tmp26, obj12);
                    }
                    formatToPartsResult = formatToParts2Result;
                  }
                }
                const intl6 = tmp45(1113).intl;
                const formatToParts3 = intl6.formatToParts;
                const obj14 = { helpdeskArticle: obj15, username: name };
                obj15 = { action: "bindOpenUrl", url: tmp48Result10.getArticleURL(HelpdeskArticles.REFERRAL_PROGRAM) };
                const mVzEG8 = tmp45(1113).t.mVzEG8;
                tmp48Result10 = HelpdeskUtilsDefault;
                formatToParts2Result = formatToParts3(mVzEG8, obj14);
              }
            }
          }
        }
        const obj16 = { bodyText: intl10.string(intl12.t.eEz1N5), bodyTextColor, canBeAccepted: false };
        const merged3 = Object.assign(obj);
        intl10 = tmp45(1113).intl;
        return obj16;
      }
    }
  }
}
