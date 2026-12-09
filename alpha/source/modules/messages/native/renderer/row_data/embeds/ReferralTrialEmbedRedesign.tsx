// Module ID: 8567
// Function ID: 8568
// Name: ReferralTrialEmbedRedesign
// Dependencies: [5053, 1389, 2185, 6020, 6003, 1071, 1391, 5204, 575, 8568, 8569, 1113, 5259, 2195, 2180, 8570, 1631, 8401, 8565, 2]
// Exports: createReferralTrialEmbedRedesign

// Module 8567 (ReferralTrialEmbedRedesign)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl13 from "intl" /* 1113 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import PremiumUtils from "PremiumUtils" /* 2180 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2195 */;
import createStyles from "createStyles" /* 5204 */;
import UserUtilsDefault from "UserUtils" /* 5259 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8401 */;
import AssetRegistryDefault from "AssetRegistry" /* 8565 */;
import _modDef8569 from "module_8569" /* 8569 */;
import ReferralProgramUtils from "ReferralProgramUtils" /* 8570 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import UserStore from "UserStore" /* 1389 */;
import SubscriptionStore from "SubscriptionStore" /* 2185 */;
import UserOfferStore from "UserOfferStore" /* 6020 */;
import IAPStore from "IAPStore" /* 6003 */;
import size from "module_2" /* 2 */;

const PremiumUtilsDefault = PremiumUtils;

const HelpdeskArticles = Constants.HelpdeskArticles;
let closure_9 = PremiumConstants.PREMIUM_TIER_2_REFERRAL_TRIAL_ID;
const result = size.fileFinishedImporting("modules/messages/native/renderer/row_data/embeds/ReferralTrialEmbedRedesign.tsx");

export function createReferralTrialEmbedRedesign(message, theme, id, relevantUserTrialOffer) {
  let acceptLabelColor;
  let backgroundColor;
  let bodyTextColor;
  let footerTextColor;
  let formatToParts4Result;
  let formatToPlainStringResult;
  let headerTextColor;
  let intervalCount;
  let intl12;
  let intl7;
  let intl8;
  let intl9;
  let linkTextColor;
  let obj10;
  let obj15;
  let obj17;
  let obj4;
  let subTextColor;
  let titleColor;
  let tmp40Result5;
  let tmp43Result12;
  let tmp43Result13;
  let tmp43Result14;
  let tmp43Result8;
  let tmp43Result9;
  if (null != message.author) {
    const obj = { titleColor: nativeDefault.colors.TEXT_DEFAULT, headerTextColor: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY, bodyTextColor: nativeDefault.colors.TEXT_SUBTLE, footerTextColor: nativeDefault.colors.TEXT_MUTED, subTextColor: nativeDefault.colors.TEXT_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL, acceptLabelColor: nativeDefault.colors.WHITE, linkTextColor: nativeDefault.colors.TEXT_LINK };
    const createNativeStyleProperties = createStyles.createNativeStyleProperties;
    createStyles;
    const tmp44 = createNativeStyleProperties(obj)(theme);
    ({ titleColor, headerTextColor, bodyTextColor, backgroundColor } = tmp44);
    ({ footerTextColor, subTextColor, acceptLabelColor, linkTextColor } = tmp44);
    const channel = ChannelStore.getChannel(message.getChannelId());
    if (null != channel) {
      if (channel.isDM()) {
        let userId;
        const getUser = UserStore.getUser;
        const tmp2 = UserStore;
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
            const tmp43Result = UserUtilsDefault;
            const name = tmp43Result.getName(user2);
            id = user2.id;
            const intl10 = tmp40(1113).intl;
            const formatToPlainString2 = intl10.formatToPlainString;
            const obj2 = { sender: name, helpdeskArticle: tmp43Result8.getArticleURL(HelpdeskArticles.REFERRAL_PROGRAM) };
            const yisueA = tmp40(1113).t.yisueA;
            tmp43Result8 = HelpdeskUtilsDefault;
            const formatToPlainString2Result = formatToPlainString2(yisueA, obj2);
            const intl11 = tmp40(1113).intl;
            const formatToParts4 = intl11.formatToParts;
            const obj3 = { sender: name, helpdeskArticle: obj4 };
            obj4 = { action: "bindOpenUrl", url: tmp43Result9.getArticleURL(HelpdeskArticles.REFERRAL_PROGRAM), linkColor: linkTextColor };
            const yisueA2 = tmp40(1113).t.yisueA;
            tmp43Result9 = HelpdeskUtilsDefault;
            const obj5 = { titleText: formatToPlainString2Result, titleColor, headerImageUrl: _modDef8569, headerText: intl12.string(intl13.t.HtTvXA), headerColor: headerTextColor, backgroundColor, borderColor: backgroundColor, learnMoreLink: formatToParts4Result };
            formatToParts4Result = formatToParts4(yisueA2, obj3);
            intl12 = tmp40(1113).intl;
            if (null == relevantUserTrialOffer) {
              const obj6 = { bodyText: intl8.string(intl13.t.eEz1N5), bodyTextColor, canBeAccepted: false };
              const merged = Object.assign(obj5);
              intl8 = tmp40(1113).intl;
              return obj6;
            } else {
              let replaced;
              let tmp17;
              let formatToPartsResult;
              const userTrialOffer = UserOfferStore.getUserTrialOffer(closure_9);
              const offerIds = IAPStore.getOfferIds();
              const _Object = Object;
              const values = Object.values(tmp40(8568).TrialIdToProductOfferId[closure_9]);
              let id1;
              const id2 = relevantUserTrialOffer.id;
              const everyResult = values.every((item) => set.has(item));
              if (userTrialOffer != null) {
                id1 = userTrialOffer.id;
              }
              const tmp43Result10 = PremiumUtilsDefault;
              const isPremiumResult = tmp43Result10.isPremium(user);
              let tmp11 = isPremiumResult;
              if (!tmp11) {
                tmp11 = isPremiumResult;
                if (user.id === id) {
                  tmp11 = null != SubscriptionStore.getPremiumTypeSubscription();
                }
              }
              const hasExpired = relevantUserTrialOffer.hasExpired;
              let tmp15 = null == relevantUserTrialOffer.expiresAt;
              const tmp43Result11 = UserUtilsDefault;
              const name1 = tmp43Result11.getName(user);
              if (!tmp15) {
                tmp15 = hasExpired;
              }
              if (!tmp15) {
                tmp15 = tmp11;
              }
              if (!tmp15) {
                tmp15 = tmp14;
              }
              if (!tmp15) {
                const expiresAt = relevantUserTrialOffer.expiresAt;
                const tmp40Result = ReferralProgramUtils;
                const referralTrialOfferExpirationCopy = tmp40Result.getReferralTrialOfferExpirationCopy(expiresAt.getTime());
                const intl = tmp40(1113).intl;
                const formatToPlainString = intl.formatToPlainString;
                const uj94C5 = tmp40(1113).t.uj94C5;
                const subscriptionTrial = relevantUserTrialOffer.subscriptionTrial;
                let interval;
                const formatIntervalDuration = PremiumUtils.formatIntervalDuration;
                PremiumUtils;
                if (subscriptionTrial != null) {
                  interval = subscriptionTrial.interval;
                }
                const subscriptionTrial2 = relevantUserTrialOffer.subscriptionTrial;
                const obj7 = { intervalType: interval, intervalCount };
                intervalCount = undefined;
                if (subscriptionTrial2 != null) {
                  intervalCount = subscriptionTrial2.intervalCount;
                }
                const obj8 = { duration: formatIntervalDuration(obj7) };
                const str = formatToPlainString(uj94C5, obj8);
                replaced = str.replace(/\*/g, "");
                tmp17 = referralTrialOfferExpirationCopy;
              }
              if (tmp11) {
                if (id !== id) {
                  if (null == relevantUserTrialOffer.redeemedAt) {
                    const intl2 = tmp40(1113).intl;
                    const formatToParts = intl2.formatToParts;
                    const obj9 = { helpdeskArticle: obj10 };
                    obj10 = { action: "bindOpenUrl", url: tmp43Result12.getArticleURL(HelpdeskArticles.REFERRAL_PROGRAM) };
                    const LwCwT9 = tmp40(1113).t.LwCwT9;
                    tmp43Result12 = HelpdeskUtilsDefault;
                    formatToPartsResult = formatToParts(LwCwT9, obj9);
                  }
                  const obj11 = { bodyText: formatToPlainStringResult, structuredBodyText: formatToPartsResult, bodyTextColor, subText: tmp17, subTextColor, canBeAccepted: !hasExpired && !tmp11 && (id2 === id1 && everyResult) && id !== id };
                  const merged1 = Object.assign(obj5);
                  let tmp32 = obj11;
                  if (!hasExpired && !tmp11 && (id2 === id1 && everyResult) && id !== id) {
                    const obj12 = { footerText: replaced, footerTextColor, canBeAccepted: !hasExpired && !tmp11 && (id2 === id1 && everyResult) && id !== id, acceptLabelText: intl7.string(intl13.t.bXTClc), acceptLabelColor, acceptLabelIconUrl: tmp40Result5.getAssetUriForEmbed(AssetRegistryDefault) };
                    const merged2 = Object.assign(obj11);
                    intl7 = tmp40(1113).intl;
                    tmp32 = obj12;
                    tmp40Result5 = renderer_EmbedUtils;
                  }
                  return tmp32;
                }
              }
              if (tmp11) {
                const intl6 = tmp40(1113).intl;
                const obj13 = { username: name1 };
                formatToPlainStringResult = intl6.formatToPlainString(tmp40(1113).t["Mptau/"], obj13);
              } else {
                if (hasExpired) {
                  if (null == relevantUserTrialOffer.redeemedAt) {
                    const intl3 = tmp40(1113).intl;
                    formatToPlainStringResult = intl3.string(tmp40(1113).t["9SNdf4"]);
                  }
                }
                if (!(id2 === id1 && everyResult)) {
                  if (null == relevantUserTrialOffer.redeemedAt) {
                    let formatToParts2Result;
                    if (id !== id) {
                      const intl4 = tmp40(1113).intl;
                      const formatToParts2 = intl4.formatToParts;
                      const tmp40Result6 = MetaQuestUtils;
                      const isMetaQuestResult = tmp40Result6.isMetaQuest();
                      const t = tmp40(1113).t;
                      const obj14 = { helpdeskArticle: obj15 };
                      obj15 = { action: "bindOpenUrl", url: tmp43Result13.getArticleURL(HelpdeskArticles.REFERRAL_PROGRAM) };
                      const tmp26 = isMetaQuestResult ? t.yqX4Dr : t["7O7Zg3"];
                      tmp43Result13 = HelpdeskUtilsDefault;
                      formatToParts2Result = formatToParts2(tmp26, obj14);
                    }
                    formatToPartsResult = formatToParts2Result;
                  }
                }
                const intl5 = tmp40(1113).intl;
                const formatToParts3 = intl5.formatToParts;
                const obj16 = { helpdeskArticle: obj17, username: name };
                obj17 = { action: "bindOpenUrl", url: tmp43Result14.getArticleURL(HelpdeskArticles.REFERRAL_PROGRAM) };
                const mVzEG8 = tmp40(1113).t.mVzEG8;
                tmp43Result14 = HelpdeskUtilsDefault;
                formatToParts2Result = formatToParts3(mVzEG8, obj16);
              }
            }
          }
        }
        const obj18 = { titleText: "", titleColor, headerImageUrl: _modDef8569, headerText: "", headerColor: headerTextColor, backgroundColor, borderColor: backgroundColor, bodyText: intl9.string(intl13.t.eEz1N5), bodyTextColor, canBeAccepted: false };
        intl9 = tmp40(1113).intl;
        return obj18;
      }
    }
  }
}
