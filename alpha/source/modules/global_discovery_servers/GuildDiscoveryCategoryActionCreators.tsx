// Module ID: 18903
// Function ID: 18904
// Name: GuildDiscoveryCategoryActionCreators
// Dependencies: [5, 2196, 18904, 1071, 1287, 572, 2]
// Exports: addGuildCategory, deleteGuildCategory, fetchMetadataForGuild, fetchSlugForGuild, maybeFetchGuildDiscoveryCategories, saveGuildMetadata, updateGuildDiscoveryMetadataAbout, updateGuildDiscoveryMetadataIsPublished, updateGuildDiscoveryMetadataReasonsToJoin, updateGuildDiscoveryMetadataSocialLinks, updateGuildEmojiDiscoverabilityEnabled, updateGuildKeywords, updateGuildPrimaryCategory

// Module 18903 (GuildDiscoveryCategoryActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import GuildDiscoveryCategoryStore from "GuildDiscoveryCategoryStore" /* 18904 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _false, _require, automaticPages, emoji_discoverability_enabled, is_published, locale, partnerActionedTimestamp, partnerApplicationTimestamp, partner_actioned_timestamp, partner_application_timestamp, reasons_to_join, slug, social_links;

let obj = function _maybeFetchGuildDiscoveryCategories() {
  let constants;
  let fetchedLocale;
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj4;
    let obj6;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let body;
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_0 = tmp4;
            locale = undefined;
            body = undefined;
            locale = locale.locale;
            if (locale !== fetchedLocale.getFetchedLocale()) {
              const HTTP = require("HTTPUtils").HTTP;
              const request = { url: constants.GUILD_DISCOVERY_CATEGORIES, query: obj4, oldFormErrors: true, rejectWithError: obj6.rejectWithMigratedError() };
              obj4 = { locale, primary_only: false };
              const get = HTTP.get;
              obj6 = require("HTTPUtils");
              c2 = 1;
              c3 = 1;
              const obj5 = { value: get(request), done: false };
              return obj5;
            }
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          body = value;
          const obj8 = { type: "GUILD_DISCOVERY_CATEGORY_FETCH_SUCCESS", categories: body.body, locale };
          obj = closure_129_1(closure_129_2[5]);
          obj.dispatch(obj8);
        }
        c3 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp16) {
        c3 = 3;
        throw tmp16;
      }
    }
  });
  return obj(...arguments);
};
obj = function _fetchMetadataForGuild() {
  obj = _asyncToGenerator(async (guildId) => {
    let closure_2;
    let closure_3;
    let closure_4;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      const HTTP = require("HTTPUtils").HTTP;
      const get = HTTP.get;
      const obj4 = { url: Endpoints.GUILD_DISCOVERY_METADATA(guildId), oldFormErrors: true, rejectWithError: true };
      await get(obj4);
      const obj5 = closure_131_1(closure_131_2[5]);
      obj5.dispatch({ type: "GUILD_DISCOVERY_METADATA_FETCH_FAIL" });
      await "IconComponent";
      const body = value.body;
      const obj8 = { primaryCategoryId: body.primary_category_id, secondaryCategoryIds: body.category_ids, keywords: body.keywords, emojiDiscoverabilityEnabled: body.emoji_discoverability_enabled, partnerActionedTimestamp: body.partner_actioned_timestamp, partnerApplicationTimestamp: body.partner_application_timestamp, isPublished: body.is_published, automaticPages, reasonsToJoin: body.reasons_to_join, socialLinks: body.social_links, about: body.about };
      const automatic_pages = body.automatic_pages;
      automaticPages = automatic_pages;
      if (automatic_pages == null) {
        automaticPages = false;
      }
      const obj9 = { type: "GUILD_UPDATE_DISCOVERY_METADATA_FROM_SERVER", guildId, metadata: obj8 };
      obj = closure_131_1(closure_131_2[5]);
      obj.dispatch(obj9);
      return obj8;
    })();
  });
  return obj(...arguments);
};
obj = function _fetchSlugForGuild() {
  obj = _asyncToGenerator(async (guildId) => {
    let c4 = 0;
    let c5 = 0;
    let c3 = 0;
    return (async function(arg0, value) {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              body = undefined;
              slug = undefined;
              c3 = 1;
              const HTTP = require("HTTPUtils").HTTP;
              const get = HTTP.get;
              c4 = 2;
              c5 = 1;
              const obj5 = { url: Endpoints.GUILD_WEB_PAGE(guildId), rejectWithError: true };
              const obj6 = { value: get(obj5), done: false };
              return obj6;
            }
          } else {
            if (1 === c4) {
              c3 = 0;
              const obj8 = { type: "GUILD_DISCOVERY_SLUG_FETCH_FAIL", guildId };
              const obj2 = closure_130_1(closure_130_2[5]);
              obj2.dispatch(obj8);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              return { value, done: true };
            } else {
              body = value;
              const _URL = URL;
              const self = this;
              const self2 = this;
              const uRL = new URL(body.body.seo.canonical_url);
              const pathname = uRL.pathname;
              slug = pathname.slice(9);
              const obj9 = { type: "GUILD_DISCOVERY_SLUG_FETCH_SUCCESS", slug };
              const obj7 = closure_130_1(closure_130_2[5]);
              obj7.dispatch(obj9);
              c3 = 0;
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp11) {
          if (0 === c3) {
            c5 = 3;
            throw tmp11;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _saveGuildMetadata() {
  obj = _asyncToGenerator(async (guildId) => {
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    const iter = (async (arg0, value) => {
      let c0;
      let c1;
      let c2;
      let c3;
      let c4;
      let c5;
      let c6;
      let c7;
      let c8;
      let c9;
      let obj13;
      let obj6;
      let obj7;
      if (reasons_to_join === 2) {
        reasons_to_join = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let primary_category_id;
          let category_ids;
          let automatic_pages;
          reasons_to_join = 2;
          if (0 === is_published) {
            if (arg0 === 1) {
              reasons_to_join = 3;
              throw value;
            } else if (arg0 === 2) {
              reasons_to_join = 3;
              return { value, done: true };
            } else {
              let closure_3 = tmp;
              let closure_2 = tmp4;
              guildId = undefined;
              _false = undefined;
              emoji_discoverability_enabled = undefined;
              partner_actioned_timestamp = undefined;
              partner_application_timestamp = undefined;
              ({ guildId: c0, primaryCategoryId: c1, keywords: c2, emojiDiscoverabilityEnabled: c3, partnerActionedTimestamp: c4, partnerApplicationTimestamp: c5, isPublished: c6, reasonsToJoin: c7, socialLinks: c8, about: c9 } = closure_0);
              body = undefined;
              primary_category_id = undefined;
              category_ids = undefined;
              keywords = undefined;
              emojiDiscoverabilityEnabled = undefined;
              partnerActionedTimestamp = undefined;
              partnerApplicationTimestamp = undefined;
              automatic_pages = undefined;
              social_links = undefined;
              about = undefined;
              is_published = 1;
              reasons_to_join = 1;
              return { value: "format", done: null };
            }
          } else if (1 === is_published) {
            if (arg0 === 1) {
              reasons_to_join = 3;
              throw value;
            } else if (arg0 === 2) {
              reasons_to_join = 3;
              return { value, done: true };
            } else {
              let obj9;
              partner_application_timestamp = 1;
              const HTTP = closure_131_0(closure_131_2[4]).HTTP;
              const request = { url: closure_131_6.GUILD_DISCOVERY_METADATA(guildId), body: obj7, oldFormErrors: true, rejectWithError: obj6.rejectWithMigratedError() };
              const patch = HTTP.patch;
              obj7 = { primary_category_id: _false, emoji_discoverability_enabled, partner_actioned_timestamp, partner_application_timestamp, keywords, reasons_to_join, social_links, about };
              if (undefined !== is_published) {
                obj9 = { is_published };
                const obj8 = { is_published };
              } else {
                obj9 = {};
              }
              const merged = Object.assign(obj9);
              is_published = 3;
              reasons_to_join = 1;
              obj6 = closure_131_0(closure_131_2[4]);
              const obj10 = { value: patch(request), done: false };
              return obj10;
            }
          } else if (2 === is_published) {
            partner_application_timestamp = 0;
            body = closure_4;
            const obj11 = { type: "GUILD_DISCOVERY_CATEGORY_UPDATE_FAIL", guildId, errors: body.body };
            const obj2 = closure_131_1(closure_131_2[5]);
            obj2.dispatch(obj11);
            throw body;
          } else if (arg0 === 1) {
            reasons_to_join = 3;
            throw value;
          } else if (arg0 === 2) {
            partner_application_timestamp = 0;
            reasons_to_join = 3;
            return { value, done: true };
          } else {
            body = value.body;
            primary_category_id = body.primary_category_id;
            category_ids = body.category_ids;
            keywords = body.keywords;
            emojiDiscoverabilityEnabled = body.emoji_discoverability_enabled;
            partnerActionedTimestamp = body.partner_actioned_timestamp;
            partnerApplicationTimestamp = body.partner_application_timestamp;
            is_published = body.is_published;
            automatic_pages = body.automatic_pages;
            reasons_to_join = body.reasons_to_join;
            social_links = body.social_links;
            about = body.about;
            const obj12 = { type: "GUILD_UPDATE_DISCOVERY_METADATA_FROM_SERVER", guildId, metadata: obj13 };
            obj13 = { primaryCategoryId: primary_category_id, secondaryCategoryIds: category_ids, keywords, emojiDiscoverabilityEnabled, partnerActionedTimestamp, partnerApplicationTimestamp, isPublished: is_published, automaticPages: _false, reasonsToJoin: reasons_to_join, socialLinks: social_links, about };
            _false = automatic_pages;
            const dispatch = closure_131_1(closure_131_2[5]).dispatch;
            closure_131_1(closure_131_2[5]);
            if (automatic_pages == null) {
              _false = false;
            }
            dispatch(obj12);
            partner_application_timestamp = 0;
            reasons_to_join = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp33) {
          closure_4 = tmp33;
          if (0 === partner_application_timestamp) {
            reasons_to_join = 3;
            throw tmp33;
          } else {
            is_published = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
const Endpoints = Constants.Endpoints;
const result = size.fileFinishedImporting("modules/global_discovery_servers/GuildDiscoveryCategoryActionCreators.tsx");

export function maybeFetchGuildDiscoveryCategories() {
  return obj(...arguments);
}
export function fetchMetadataForGuild() {
  return obj(...arguments);
}
export function fetchSlugForGuild() {
  return obj(...arguments);
}
export function updateGuildPrimaryCategory(guildId, primaryCategoryId) {
  obj = DispatcherDefault;
  const obj2 = { type: "GUILD_UPDATE_DISCOVERY_METADATA", guildId, primaryCategoryId };
  obj.dispatch(obj2);
}
export function updateGuildKeywords(guildId, keywords) {
  obj = DispatcherDefault;
  const obj2 = { type: "GUILD_UPDATE_DISCOVERY_METADATA", guildId, keywords };
  obj.dispatch(obj2);
}
export function updateGuildEmojiDiscoverabilityEnabled(guildId, emojiDiscoverabilityEnabled) {
  obj = DispatcherDefault;
  const obj2 = { type: "GUILD_UPDATE_DISCOVERY_METADATA", guildId, emojiDiscoverabilityEnabled };
  obj.dispatch(obj2);
}
export function updateGuildDiscoveryMetadataIsPublished(guildId, isPublished) {
  obj = DispatcherDefault;
  const obj2 = { type: "GUILD_UPDATE_DISCOVERY_METADATA", guildId, isPublished };
  obj.dispatch(obj2);
}
export function updateGuildDiscoveryMetadataAbout(guildId, about) {
  obj = DispatcherDefault;
  const obj2 = { type: "GUILD_UPDATE_DISCOVERY_METADATA", guildId, about };
  obj.dispatch(obj2);
}
export function updateGuildDiscoveryMetadataReasonsToJoin(guildId, reasonsToJoin) {
  obj = DispatcherDefault;
  const obj2 = { type: "GUILD_UPDATE_DISCOVERY_METADATA", guildId, reasonsToJoin };
  obj.dispatch(obj2);
}
export function updateGuildDiscoveryMetadataSocialLinks(guildId, socialLinks) {
  obj = DispatcherDefault;
  const obj2 = { type: "GUILD_UPDATE_DISCOVERY_METADATA", guildId, socialLinks };
  obj.dispatch(obj2);
}
export function saveGuildMetadata() {
  return obj(...arguments);
}
export function addGuildCategory(guildId, categoryId) {
  let obj2;
  _require = guildId;
  const HTTP = require("HTTPUtils").HTTP;
  obj = { url: Endpoints.GUILD_DISCOVERY_UPDATE_CATEGORY(guildId, categoryId), oldFormErrors: true, rejectWithError: obj2.rejectWithMigratedError() };
  const put = HTTP.put;
  obj2 = require("HTTPUtils");
  const putResult = put(obj);
  const nextPromise = putResult.then(() => {
    obj = DispatcherDefault;
    const obj2 = { type: "GUILD_DISCOVERY_CATEGORY_ADD", guildId, categoryId };
    obj.dispatch(obj2);
  });
  nextPromise.catch((error) => {
    obj = DispatcherDefault;
    const obj2 = { type: "GUILD_DISCOVERY_CATEGORY_UPDATE_FAIL", guildId, errors: error.body };
    obj.dispatch(obj2);
  });
}
export function deleteGuildCategory(guildId, categoryId) {
  let obj2;
  _require = guildId;
  const HTTP = require("HTTPUtils").HTTP;
  obj = { url: Endpoints.GUILD_DISCOVERY_UPDATE_CATEGORY(guildId, categoryId), oldFormErrors: true, rejectWithError: obj2.rejectWithMigratedError() };
  const del = HTTP.del;
  obj2 = require("HTTPUtils");
  const delResult = del(obj);
  const nextPromise = delResult.then(() => {
    obj = DispatcherDefault;
    const obj2 = { type: "GUILD_DISCOVERY_CATEGORY_DELETE", guildId, categoryId };
    obj.dispatch(obj2);
  });
  nextPromise.catch((error) => {
    obj = DispatcherDefault;
    const obj2 = { type: "GUILD_DISCOVERY_CATEGORY_UPDATE_FAIL", guildId, errors: error.body };
    obj.dispatch(obj2);
  });
}
