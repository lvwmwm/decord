// Module ID: 8736
// Function ID: 8737
// Name: StorefrontPromotionRecord
// Dependencies: [1409, 8737, 8739, 8740, 8738, 8741, 8742, 8743, 2]
// Exports: doesStorefrontPromotionCoverSku, getCollectiblesCollectAndClaim, getCollectiblesCollectionSale, getCollectiblesCollectionSequencedOffer, getCollectiblesTargetedOffer

// Module 8736 (StorefrontPromotionRecord)
import StorefrontCollectiblesTypes from "StorefrontCollectiblesTypes" /* 8737 */;
import CollectiblesPromotionIcon from "CollectiblesPromotionIcon" /* 8738 */;
import CollectiblesPromotionBlockTarget from "CollectiblesPromotionBlockTarget" /* 8739 */;
import CollectiblesPromotionBlockStyle from "CollectiblesPromotionBlockStyle" /* 8740 */;
import CollectiblesPromotionCountdownUnit from "CollectiblesPromotionCountdownUnit" /* 8741 */;
import Record from "Record" /* 1409 */;
import size from "module_2" /* 2 */;

let display_name;

function isEnumValue(arg0, arg1) {
  const values = Object.values(arg0);
  return values.includes(arg1);
}
function parseCollectiblesShared(shared) {
  let help_center;
  let obj22;
  let obj8;
  let progress_indicator;
  let progress_steps;
  let tmp;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp8;
  let tmp9;
  ({ progress_indicator, navigation, help_center } = shared);
  const obj = { title: progress_indicator.title, description: progress_indicator.description, rewardStates: tmp, assets: obj8, style: tmp6 };
  tmp = undefined;
  if (null != progress_indicator.indicator_reward_states) {
    const indicator_reward_states = progress_indicator.indicator_reward_states;
    let tmp2;
    if (null != indicator_reward_states.in_progress) {
      const obj2 = { progressSteps: progress_steps.map(parseCollectiblesProgressIndicatorRewardState) };
      progress_steps = indicator_reward_states.in_progress.progress_steps;
      tmp2 = obj2;
    }
    const obj3 = { inProgress: tmp2, earned: tmp4, consumed: tmp5 };
    tmp4 = undefined;
    if (null != indicator_reward_states.earned) {
      const obj6 = { title: null, description: null };
      ({ title: obj4.title, description: obj4.description } = indicator_reward_states.earned);
      tmp4 = obj6;
    }
    tmp5 = undefined;
    if (null != indicator_reward_states.consumed) {
      const obj7 = { title: null, description: null };
      ({ title: obj5.title, description: obj5.description } = indicator_reward_states.consumed);
      tmp5 = obj7;
    }
    tmp = obj3;
  }
  tmp6 = undefined;
  obj8 = { backgroundUrl: progress_indicator.assets.background_url, rewardPreview: { hiddenUrl: progress_indicator.assets.reward_preview.hidden_url, revealedUrl: progress_indicator.assets.reward_preview.revealed_url } };
  if (null != progress_indicator.style) {
    tmp6 = { contentTheme: progress_indicator.style.content_theme, progressColor: progress_indicator.style.progress_color };
    const obj9 = { contentTheme: progress_indicator.style.content_theme, progressColor: progress_indicator.style.progress_color };
  }
  let tab;
  const obj10 = { progressIndicator: obj, navigation: tmp8, helpCenter: tmp9 };
  if (navigation != null) {
    tab = navigation.tab;
  }
  tmp8 = undefined;
  if (null != tab) {
    const obj21 = { tab: obj22 };
    tmp8 = obj21;
    obj22 = { title: navigation.tab.title, icon: navigation.tab.icon };
  }
  tmp9 = undefined;
  if (null != help_center) {
    const obj23 = { text: null, id: null };
    ({ text: obj11.text, id: obj11.id } = help_center);
    tmp9 = obj23;
  }
  return obj10;
}
function parseCollectiblesProgressIndicatorRewardState(title) {
  return { title: title.title, description: title.description };
}
class StorefrontPromotionRecord extends Record {
  constructor(skuIds) {
    const tmp3 = new StorefrontPromotionRecord(tmp2, tmp);
    ({ id: tmp3.id, applicationId: tmp3.applicationId, name: tmp3.name, displayName: tmp3.displayName, rewardType: tmp3.rewardType, rewardStatus: tmp3.rewardStatus, rewardConfig: tmp3.rewardConfig } = skuIds);
    skuIds = null;
    if (Array.isArray(skuIds.skuIds)) {
      skuIds = skuIds.skuIds;
    }
    tmp3.skuIds = skuIds;
    ({ appliesToAllSkus: tmp3.appliesToAllSkus, includeBundles: tmp3.includeBundles, startsAt: tmp3.startsAt, endsAt: tmp3.endsAt, redemptionEndsAt: tmp3.redemptionEndsAt, progress: tmp3.progress, tenantMetadata: tmp3.tenantMetadata } = skuIds);
    return tmp3;
  }
  static createFromServer(display_name) {
    let RIGHT;
    let RIGHT2;
    let _Date1;
    let application_id;
    let applies_to_all_skus;
    let countdown_style;
    let flag;
    let flag2;
    let help_center_id;
    let hero_rive_url;
    let hero_url;
    let id;
    let include_bundles;
    let merged2;
    let name;
    let obj10;
    let obj11;
    let obj12;
    let obj14;
    let obj15;
    let obj16;
    let obj17;
    let obj19;
    let obj20;
    let obj21;
    let obj23;
    let obj24;
    let obj28;
    let obj31;
    let obj7;
    let obj8;
    let offer_notice;
    let orbs_quantity;
    let progress_steps;
    let progress_steps1;
    let reward_status;
    let reward_type;
    let show_countdown_cta;
    let sku_ids;
    let target;
    let text;
    let text2;
    let tmp12;
    let tmp28;
    let tmp29;
    let tmp30;
    let tmp31;
    let tmp32;
    let tmp33;
    let tmp6;
    let type;
    const f95741 = (heroUrl) => ({ heroUrl: heroUrl.hero_url });
    ({ id, application_id, name } = display_name);
    if (name == null) {
      name = null;
    }
    display_name = display_name.display_name;
    if (display_name == null) {
      display_name = null;
    }
    ({ reward_status, reward_type } = display_name);
    if (reward_status == null) {
      reward_status = null;
    }
    let tmp3 = null;
    if (null != display_name.reward_config) {
      const reward_config = display_name.reward_config;
      let tmp4 = null;
      if (null != reward_config) {
        let tmp5 = null;
        if (null != reward_config.discount) {
          let obj = { id: reward_config.discount.id, type: reward_config.discount.type, amount: reward_config.discount.amount, fiatEnabled: reward_config.discount.fiat_enabled };
          tmp5 = obj;
        }
        let obj2 = { discount: tmp5, action: tmp6 };
        tmp6 = null;
        if (null != reward_config.action) {
          const obj3 = { actionType: reward_config.action.action_type, deliveryMode: reward_config.action.delivery_mode, skuIds: sku_ids, orbsBackQuantity: orbs_quantity };
          sku_ids = reward_config.action.sku_ids;
          if (sku_ids == null) {
            sku_ids = [];
          }
          const orbs_back = reward_config.action.orbs_back;
          orbs_quantity = undefined;
          if (orbs_back != null) {
            const first = orbs_back.tiers[0];
            if (first != null) {
              orbs_quantity = first.orbs_quantity;
            }
          }
          if (orbs_quantity == null) {
            orbs_quantity = null;
          }
          tmp6 = obj3;
        }
        tmp4 = obj2;
      }
      tmp3 = tmp4;
    }
    let sku_ids1 = display_name.sku_ids;
    if (sku_ids1 == null) {
      sku_ids1 = null;
    }
    let date = null;
    ({ applies_to_all_skus, include_bundles } = display_name);
    if (null != display_name.starts_at) {
      let tmp11 = globalThis;
      const _Date = Date;
      const self = this;
      const self2 = this;
      date = new Date(display_name.starts_at);
    }
    let date1 = null;
    if (null != display_name.ends_at) {
      const _Date2 = Date;
      const self3 = this;
      const self4 = this;
      date1 = new Date(display_name.ends_at);
    }
    let date2 = null;
    if (null != display_name.redemption_ends_at) {
      let tmp16 = globalThis;
      _Date1 = Date;
      const self5 = this;
      const self6 = this;
      date2 = new Date(display_name.redemption_ends_at);
    }
    let tmp18 = null;
    if (null != display_name.progress) {
      const progress = display_name.progress;
      const obj5 = { current: null, target, label: progress.label };
      ({ current: obj4.current, target } = progress);
      tmp18 = obj5;
    }
    let tmp19 = null;
    if (null != display_name.tenant_metadata) {
      const tenant_metadata = display_name.tenant_metadata;
      _Date1 = undefined;
      if (null != tenant_metadata.collectibles) {
        target = tenant_metadata.collectibles;
        type = target.type;
        hero_rive_url = require;
        obj28 = dependencyMap;
        if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECT_AND_CLAIM === type) {
          type = target.subtype;
          if (hero_rive_url(8737).StorefrontPromotionCollectAndClaimSubtype.TAKEOVER === type) {
            const obj6 = { type: hero_rive_url(8737).StorefrontPromotionCollectiblesType.COLLECT_AND_CLAIM, subtype: hero_rive_url(8737).StorefrontPromotionCollectAndClaimSubtype.TAKEOVER, collectionId: target.collection_id, shopHome: obj7, indexPage: obj14, shared: obj28 };
            const reward_states = target.shop_home.reward_states;
            obj7 = { title: target.shop_home.title, description: target.shop_home.description, rewardStates: obj8, style: tmp32 };
            obj8 = { inProgress: obj10, earned: obj11, consumed: obj12 };
            obj10 = { progressSteps: progress_steps.map(f95741) };
            progress_steps = reward_states.in_progress.progress_steps;
            tmp32 = undefined;
            obj11 = { heroUrl: reward_states.earned.hero_url };
            obj12 = { heroUrl: reward_states.consumed.hero_url };
            if (null != target.shop_home.style) {
              tmp32 = { contentTheme: target.shop_home.style.content_theme };
              const obj13 = { contentTheme: target.shop_home.style.content_theme };
            }
            const reward_states2 = target.index_page.reward_states;
            obj14 = { description: target.index_page.description, rewardStates: obj15, style: tmp33 };
            obj15 = { inProgress: obj16, earned: obj17, consumed: type };
            obj16 = { progressSteps: progress_steps1.map(f95741) };
            progress_steps1 = reward_states2.in_progress.progress_steps;
            type = { heroUrl: hero_url };
            hero_url = reward_states2.consumed.hero_url;
            tmp33 = undefined;
            obj17 = { heroUrl: reward_states2.earned.hero_url };
            if (null != target.index_page.style) {
              type = { contentTheme: target.index_page.style.content_theme };
              tmp33 = type;
            }
            hero_rive_url = parseCollectiblesShared;
            obj28 = parseCollectiblesShared(target.shared);
            merged2 = obj6;
          } else if (hero_rive_url(8737).StorefrontPromotionCollectAndClaimSubtype.BASIC === type) {
            const obj18 = { type: hero_rive_url(8737).StorefrontPromotionCollectiblesType.COLLECT_AND_CLAIM, subtype: hero_rive_url(8737).StorefrontPromotionCollectAndClaimSubtype.BASIC, collectionId: target.collection_id, shopHome: obj19, indexPage: obj21, shared: type };
            obj19 = { title: target.shop_home.title, description: target.shop_home.description, style: tmp30 };
            tmp30 = undefined;
            if (null != target.shop_home.style) {
              obj20 = { contentTheme: target.shop_home.style.content_theme };
              tmp30 = obj20;
            }
            obj21 = { description: target.index_page.description, style: tmp31 };
            tmp31 = undefined;
            if (null != target.index_page.style) {
              obj20 = { contentTheme: target.index_page.style.content_theme };
              tmp31 = obj20;
            }
            hero_url = parseCollectiblesShared;
            type = parseCollectiblesShared(target.shared);
            merged2 = obj18;
          }
        } else if (hero_rive_url(8737).StorefrontPromotionCollectiblesType.TARGETED_OFFER === type) {
          const reward = target.reward;
          let nagbar;
          if (reward != null) {
            const storefront = reward.storefront;
            if (storefront != null) {
              nagbar = storefront.nagbar;
            }
          }
          offer_notice = undefined;
          if (reward != null) {
            const checkout = reward.checkout;
            if (checkout != null) {
              offer_notice = checkout.offer_notice;
            }
          }
          let override_title;
          if (reward != null) {
            obj20 = reward.collected;
            if (obj20 != null) {
              override_title = obj20.override_title;
            }
          }
          progress_steps1 = undefined;
          if (null != override_title) {
            obj20 = "";
            if ("" !== override_title) {
              progress_steps1 = override_title;
            }
          }
          hero_url = undefined;
          if (reward != null) {
            hero_url = reward.flavor;
          }
          if (null == nagbar) {
            if (null == offer_notice) {
              if (null == progress_steps1) {
                let obj22;
                if (null == hero_url) {
                  type = { type: hero_rive_url(8737).StorefrontPromotionCollectiblesType.TARGETED_OFFER };
                  obj22 = type;
                }
                merged2 = obj22;
              }
            }
          }
          obj22 = { type: hero_rive_url(8737).StorefrontPromotionCollectiblesType.TARGETED_OFFER, reward: type };
          let tmp27;
          if (null != nagbar) {
            const header_text = nagbar.header_text;
            obj23 = { headerText: header_text, cta: tmp28, helpCenterId: help_center_id, icon: text2 };
            tmp28 = undefined;
            if (null != nagbar.cta) {
              text = nagbar.cta.text;
              obj24 = { text };
              tmp28 = obj24;
            }
            help_center_id = nagbar.help_center_id;
            text2 = nagbar.icon;
            tmp27 = { nagbar: obj23 };
            const obj25 = { nagbar: obj23 };
          }
          type = { storefront: tmp27, checkout: tmp29, collected: obj20, flavor: hero_url };
          tmp29 = undefined;
          if (null != offer_notice) {
            let icon = offer_notice.icon;
            obj23 = { icon, text: text2 };
            text2 = offer_notice.text;
            offer_notice = { offerNotice: obj23 };
            tmp29 = offer_notice;
          }
          obj20 = undefined;
          if (null != progress_steps1) {
            offer_notice = { overrideTitle: progress_steps1 };
            obj20 = offer_notice;
          }
        } else if (hero_rive_url(8737).StorefrontPromotionCollectiblesType.COLLECTION_SALE === type) {
          offer_notice = target.navigation;
          const obj26 = { type: hero_rive_url(8737).StorefrontPromotionCollectiblesType.COLLECTION_SALE, collectionId: null, countdownStyle: null, showCountdownCta: show_countdown_cta, countdownPosition: RIGHT2, showUpsellBlocks: flag2, navigation: type };
          ({ collection_id: obj9.collectionId, countdown_style: obj9.countdownStyle, show_countdown_cta } = target);
          if (show_countdown_cta == null) {
            show_countdown_cta = true;
          }
          RIGHT2 = target.countdown_position;
          if (RIGHT2 == null) {
            RIGHT2 = hero_rive_url(8742).CollectiblesPromotionCountdownPosition.RIGHT;
          }
          flag2 = target.show_upsell_blocks;
          if (flag2 == null) {
            flag2 = false;
          }
          let tab;
          if (offer_notice != null) {
            tab = offer_notice.tab;
          }
          type = undefined;
          if (null != tab) {
            hero_url = { tab: obj20 };
            obj20 = { title: offer_notice.tab.title, icon: offer_notice };
            offer_notice = offer_notice.tab.icon;
            type = hero_url;
          }
          merged2 = obj26;
        } else if (hero_rive_url(8737).StorefrontPromotionCollectiblesType.COLLECTION_SEQUENCED_OFFER === type) {
          offer_notice = target.navigation;
          const obj27 = { type: hero_rive_url(8737).StorefrontPromotionCollectiblesType.COLLECTION_SEQUENCED_OFFER, collectionId: null, position: null, countdownStyle: countdown_style, showCountdownCta: flag, countdownPosition: RIGHT, navigation: type };
          ({ collection_id: obj29.collectionId, position: obj29.position, countdown_style } = target);
          if (countdown_style == null) {
            countdown_style = hero_rive_url(8743).CollectionPromotionCountdownStyle.DARK;
          }
          flag = target.show_countdown_cta;
          if (flag == null) {
            flag = true;
          }
          RIGHT = target.countdown_position;
          if (RIGHT == null) {
            RIGHT = hero_rive_url(8742).CollectiblesPromotionCountdownPosition.RIGHT;
          }
          let tab1;
          if (offer_notice != null) {
            tab1 = offer_notice.tab;
          }
          type = undefined;
          if (null != tab1) {
            hero_url = { tab: obj20 };
            obj20 = { title: offer_notice.tab.title, icon: offer_notice };
            offer_notice = offer_notice.tab.icon;
            type = hero_url;
          }
          merged2 = obj27;
        }
        let tmp34;
        if (null != merged2) {
          let obj30;
          obj28 = function parseCollectiblesBlocks(blocks) {
            let NONE;
            if (null != blocks) {
              const obj2 = {};
              const _Object2 = Object;
              const values = Object.values(CollectiblesPromotionBlockTarget.CollectiblesPromotionBlockTarget);
              const iter = values[Symbol.iterator]();
              const nextResult = iter.next();
              while (iter !== undefined) {
                let tmp5 = blocks[nextResult];
                let tmp6 = tmp5;
                let style;
                let tmp4 = nextResult;
                if (tmp5 != null) {
                  style = tmp5.style;
                }
                if (style == null) {
                  style = CollectiblesPromotionBlockStyle.CollectiblesPromotionBlockStyle.GREEN;
                }
                let tmp12 = style;
                let icon;
                if (tmp6 != null) {
                  icon = tmp6.icon;
                }
                if (icon == null) {
                  icon = CollectiblesPromotionIcon.CollectiblesPromotionIcon.TAG;
                }
                let tmp19 = icon;
                let label;
                if (tmp6 != null) {
                  label = tmp6.label;
                }
                let tmp22 = null != label;
                if (tmp22) {
                  tmp22 = "" !== tmp6.label;
                }
                if (tmp22) {
                  tmp22 = isEnumValue(CollectiblesPromotionBlockStyle.CollectiblesPromotionBlockStyle, tmp12);
                }
                if (tmp22) {
                  tmp22 = isEnumValue(CollectiblesPromotionIcon.CollectiblesPromotionIcon, tmp19);
                }
                if (tmp22) {
                  let obj = { label: tmp6.label, style: tmp12, icon: tmp19, countdownUnit: NONE };
                  let tmp42 = require;
                  let tmp44 = dependencyMap;
                  if (isEnumValue(CollectiblesPromotionCountdownUnit.CollectiblesPromotionCountdownUnit, tmp6.countdown_unit)) {
                    NONE = tmp6.countdown_unit;
                  } else {
                    NONE = tmp42(tmp44[5]).CollectiblesPromotionCountdownUnit.NONE;
                  }
                  obj2[tmp4] = obj;
                }
                continue;
              }
              const _Object = Object;
              let tmp48;
              if (Object.keys(obj2).length > 0) {
                tmp48 = obj2;
              }
              return tmp48;
            }
          };
          type = obj28(target.blocks);
          hero_rive_url = target.hero_rive_url;
          target = {};
          let tmp35 = target;
          let tmp36 = merged2;
          const merged = Object.assign(merged2);
          if (null != type) {
            obj28 = { blocks: type };
            obj30 = obj28;
          } else {
            obj30 = {};
          }
          let tmp38 = target;
          let tmp39 = obj30;
          const merged1 = Object.assign(obj30);
          if (typeof hero_rive_url === "string") {
            if ("" !== hero_rive_url) {
              obj28 = { heroRiveUrl: hero_rive_url };
              obj31 = obj28;
            }
            tmp12 = target;
            let tmp41 = obj31;
            merged2 = Object.assign(obj31);
            tmp34 = target;
          }
          obj31 = {};
        }
        _Date1 = tmp34;
      }
      tmp19 = { collectibles: _Date1 };
      const obj59 = { collectibles: _Date1 };
    }
    if (typeof StorefrontPromotionRecord === "function") {
      let tmp42 = StorefrontPromotionRecord;
      const self7 = this;
      const self8 = this;
      let tmp43 = new StorefrontPromotionRecord(tmp12, obj31, text, obj24, text2, obj23, progress_steps1, offer_notice, obj20, hero_url, type, hero_rive_url, obj28, merged2, target, _Date1, tmp, this, id, application_id);
      let tmp44 = tmp43;
      tmp43.id = id;
      tmp43.applicationId = application_id;
      tmp43.name = name;
      tmp43.displayName = display_name;
      tmp43.rewardType = reward_type;
      tmp43.rewardStatus = reward_status;
      tmp43.rewardConfig = tmp3;
      let tmp45 = globalThis;
      const _Array = Array;
      let tmp46 = null;
      if (Array.isArray(sku_ids1)) {
        tmp46 = sku_ids1;
      }
      tmp43.skuIds = tmp46;
      tmp43.appliesToAllSkus = applies_to_all_skus;
      tmp43.includeBundles = include_bundles;
      tmp43.startsAt = date;
      tmp43.endsAt = date1;
      tmp43.redemptionEndsAt = date2;
      tmp43.progress = tmp18;
      tmp43.tenantMetadata = tmp19;
      return tmp43;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/storefront/records/StorefrontPromotionRecord.tsx");

export default StorefrontPromotionRecord;
export function getCollectiblesTargetedOffer(tenantMetadata) {
  let collectibles;
  if (tenantMetadata != null) {
    tenantMetadata = tenantMetadata.tenantMetadata;
    if (tenantMetadata != null) {
      collectibles = tenantMetadata.collectibles;
    }
  }
  let type;
  if (collectibles != null) {
    type = collectibles.type;
  }
  let tmp3;
  if (type === StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.TARGETED_OFFER) {
    tmp3 = collectibles;
  }
  return tmp3;
}
export function getCollectiblesCollectAndClaim(tenantMetadata) {
  let collectibles;
  if (tenantMetadata != null) {
    tenantMetadata = tenantMetadata.tenantMetadata;
    if (tenantMetadata != null) {
      collectibles = tenantMetadata.collectibles;
    }
  }
  let type;
  if (collectibles != null) {
    type = collectibles.type;
  }
  let tmp3;
  if (type === StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECT_AND_CLAIM) {
    tmp3 = collectibles;
  }
  return tmp3;
}
export function getCollectiblesCollectionSale(tenantMetadata) {
  let collectibles;
  if (tenantMetadata != null) {
    tenantMetadata = tenantMetadata.tenantMetadata;
    if (tenantMetadata != null) {
      collectibles = tenantMetadata.collectibles;
    }
  }
  let type;
  if (collectibles != null) {
    type = collectibles.type;
  }
  let tmp3;
  if (type === StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECTION_SALE) {
    tmp3 = collectibles;
  }
  return tmp3;
}
export function getCollectiblesCollectionSequencedOffer(tenantMetadata) {
  let collectibles;
  if (tenantMetadata != null) {
    tenantMetadata = tenantMetadata.tenantMetadata;
    if (tenantMetadata != null) {
      collectibles = tenantMetadata.collectibles;
    }
  }
  let type;
  if (collectibles != null) {
    type = collectibles.type;
  }
  let tmp3;
  if (type === StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECTION_SEQUENCED_OFFER) {
    tmp3 = collectibles;
  }
  return tmp3;
}
export function doesStorefrontPromotionCoverSku(appliesToAllSkus, arg1) {
  appliesToAllSkus = appliesToAllSkus.appliesToAllSkus;
  if (!appliesToAllSkus) {
    let tmp3 = null != arg1;
    if (tmp3) {
      const skuIds = appliesToAllSkus.skuIds;
      let hasItem;
      if (skuIds != null) {
        hasItem = skuIds.includes(arg1);
      }
      tmp3 = true === hasItem;
    }
    appliesToAllSkus = tmp3;
  }
  return appliesToAllSkus;
}
