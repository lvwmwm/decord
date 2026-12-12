// Module ID: 15678
// Function ID: 15679
// Name: GuildProductsStore
// Dependencies: [1088, 11, 5171, 504, 572, 2]

// Module 15678 (GuildProductsStore)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import DurationsDefault from "Durations" /* 1088 */;
import SecondaryIndexMap from "SecondaryIndexMap" /* 5171 */;
import size from "module_2" /* 2 */;

let closure_3, closure_4, closure_5, closure_6, closure_8;

const FetchState = { NOT_FETCHED: 0, [0]: "NOT_FETCHED", FETCHING: 1, [1]: "FETCHING", FETCHED: 2, [2]: "FETCHED" };
const _false = {};
const React3 = {};
const hasOwnProperty = {};
const metroRequire = {};
let metroImportDefault = 0;
const metroImportAll = {};
let closure_9 = 10 * DurationsDefault.Millis.MINUTE;
const secondaryIndexMap = new SecondaryIndexMap.SecondaryIndexMap((guild_id) => {
  const items = ["guild:" + guild_id.guild_id];
  if (guild_id.published) {
    const _HermesInternal = HermesInternal;
    items.push("guild:" + guild_id.guild_id + ":published");
  }
  return items;
}, (id) => {
  let diff;
  const obj = SnowflakeUtilsDefault;
  const extractTimestampResult = obj.extractTimestamp(id.id);
  if (id.published) {
    diff = -extractTimestampResult;
  } else {
    diff = 1000000000000 - extractTimestampResult;
  }
  return diff;
});
let closure_11 = [];
const Store = get_initializedDefault.Store;
class GuildProductsStore extends Store {
  getGuildProductsForGuildFetchState(arg0) {
    let NOT_FETCHED = closure_3[arg0];
    if (NOT_FETCHED == null) {
      NOT_FETCHED = obj.NOT_FETCHED;
    }
    return NOT_FETCHED;
  }
  hasLoadedGuildProductsForGuild(arg0) {
    return true === closure_6[arg0];
  }
  getGuildProductsRevision(arg0) {
    let num = closure_8[arg0];
    if (num == null) {
      num = 0;
    }
    return num;
  }
  getGuildProduct(arg0) {
    return secondaryIndexMap.get(arg0);
  }
  getGuildProductsForGuild(arg0, arg1) {
    let values2;
    if (null == arg0) {
      values2 = closure_11;
    } else {
      let combined;
      const _HermesInternal = HermesInternal;
      const values = secondaryIndexMap.values;
      if (tmp) {
        combined = concat(arg0, ":published");
      } else {
        combined = concat(arg0);
      }
      values2 = values(combined);
    }
    return values2;
  }
  getGuildProductFetchState(arg0) {
    let NOT_FETCHED = closure_4[arg0];
    if (NOT_FETCHED == null) {
      NOT_FETCHED = obj.NOT_FETCHED;
    }
    return NOT_FETCHED;
  }
  isGuildProductsCacheExpired(arg0) {
    let num = closure_5[arg0];
    const timestamp = Date.now();
    if (num == null) {
      num = 0;
    }
    return timestamp - num > closure_9;
  }
}
const prototype = GuildProductsStore.prototype;
GuildProductsStore.displayName = "GuildProductsStore";
const obj2 = {
  CONNECTION_OPEN: function handleConnectionOpen() {
    secondaryIndexMap.clear();
    closure_3 = {};
    closure_4 = {};
    closure_5 = {};
    closure_6 = {};
    closure_8 = {};
  },
  GUILD_PRODUCTS_FETCH: function handleFetchGuildProducts(guildId) {
    guildId = guildId.guildId;
    closure_3[guildId] = obj.FETCHING;
    closure_6[guildId] = false;
    const values = secondaryIndexMap.values;
    const items = [...values("guild:" + guildId)];
    const item = items.forEach((id) => {
      set.delete(id.id);
    });
    metroImportDefault = metroImportDefault + 1;
    closure_8[guildId] = metroImportDefault;
  },
  GUILD_PRODUCTS_FETCH_SUCCESS: function handleFetchProductsSuccess(arg0) {
    let constants;
    let guildId;
    let products;
    ({ guildId, products } = arg0);
    closure_3[guildId] = obj.FETCHED;
    closure_5[guildId] = Date.now();
    closure_6[guildId] = true;
    const item = products.forEach((id) => {
      const result = secondaryIndexMap.set(id.id, id);
      closure_1_4[id.id] = constants.FETCHED;
    });
    metroImportDefault = metroImportDefault + 1;
    closure_8[guildId] = metroImportDefault;
  },
  GUILD_PRODUCTS_FETCH_FAILURE: function handleFetchProductsFailure(guildId) {
    guildId = guildId.guildId;
    closure_3[guildId] = obj.FETCHED;
    closure_6[guildId] = false;
  },
  GUILD_PRODUCT_CREATE: function handleCreateProduct(product) {
    product = product.product;
    const result = secondaryIndexMap.set(product.id, product);
    metroImportDefault = metroImportDefault + 1;
    closure_8[product.guild_id] = metroImportDefault;
  },
  GUILD_PRODUCT_UPDATE: function handleUpdateProduct(product) {
    product = product.product;
    const result = secondaryIndexMap.set(product.id, product);
    metroImportDefault = metroImportDefault + 1;
    closure_8[product.guild_id] = metroImportDefault;
  },
  GUILD_PRODUCT_DELETE: function handleDeleteProduct(productId) {
    productId = productId.productId;
    const value = secondaryIndexMap.get(productId);
    secondaryIndexMap.delete(productId);
    if (null != value) {
      metroImportDefault = metroImportDefault + 1;
      closure_8[value.guild_id] = metroImportDefault;
    }
  },
  GUILD_PRODUCT_FETCH: function handleFetchGuildProduct(productId) {
    closure_4[productId.productId] = obj.FETCHING;
  },
  GUILD_PRODUCT_FETCH_SUCCESS: function handleFetchProductSuccess(product) {
    product = product.product;
    closure_4[product.id] = obj.FETCHED;
    const result = secondaryIndexMap.set(product.id, product);
    metroImportDefault = metroImportDefault + 1;
    closure_8[product.guild_id] = metroImportDefault;
  },
  GUILD_PRODUCT_FETCH_FAILURE: function handleFetchProductFailure(productId) {
    productId = productId.productId;
    closure_4[productId] = obj.FETCHED;
    if (404 === productId.error.status) {
      const value = secondaryIndexMap.get(productId);
      secondaryIndexMap.delete(productId);
      if (null != value) {
        metroImportDefault = metroImportDefault + 1;
        closure_8[value.guild_id] = metroImportDefault;
      }
    }
  }
};
const guildProductsStore = new GuildProductsStore(DispatcherDefault, obj2);
let result = size.fileFinishedImporting("modules/guild_products/GuildProductsStore.tsx");

export default guildProductsStore;
export { FetchState };
