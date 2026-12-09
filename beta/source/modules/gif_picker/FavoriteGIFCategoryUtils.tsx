// Module ID: 11109
// Function ID: 11110
// Name: FavoriteGIFCategoryUtils
// Dependencies: [12, 11110, 1234, 2]
// Exports: addFavoriteGIFCategory, deleteFavoriteGIFCategory, getFavoriteGIFCategoryTiles, pickFavoriteGIFCategoryCover, renameFavoriteGIFCategory, reorderFavoriteGIFCategories, setFavoriteGIFInCategory

// Module 11109 (FavoriteGIFCategoryUtils)
import _modDef12 from "module_12" /* 12 */;
import frecency_user_settings from "frecency_user_settings" /* 1234 */;
import GifPickerUtils from "GifPickerUtils" /* 11110 */;
import size from "module_2" /* 2 */;

let map;

function sortFavoriteGIFCategories(categories) {
  const obj = _modDef12;
  return obj.sortBy(categories, "order");
}
const result = size.fileFinishedImporting("modules/gif_picker/FavoriteGIFCategoryUtils.tsx");

export const MAX_FAVORITE_GIF_CATEGORIES = 100;
export const MAX_FAVORITE_GIF_CATEGORY_NAME_LENGTH = 100;
export { sortFavoriteGIFCategories };
export function getFavoriteGIFCategoryTiles(arg0, gifs, arr) {
  let arr3;
  map = new Map(arr.map((id) => {
    const items = [id.id, []];
    return items;
  }));
  let items = [];
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let flag = false;
    let tmp3 = gifs[nextResult.url];
    let categoryIds;
    let _Set = Set;
    if (tmp3 != null) {
      categoryIds = tmp3.categoryIds;
    }
    let self = this;
    let self2 = this;
    let _Set1 = new _Set(categoryIds);
    for (const item10036 of _Set1) {
      let value = map.get(item10036);
      let arr2 = value;
      if (null != value) {
        arr = arr2.push(tmp2);
        flag = true;
      }
      continue;
    }
    let tmp13 = flag;
    if (!tmp13) {
      let arr5 = items.push(tmp2);
    }
    continue;
  }
  let obj = {
    tiles: arr3.map((id) => {
      let items;
      id = id.id;
      const obj = { categoryId: id, name: id.name, items };
      items = map.get(id);
      if (items == null) {
        items = [];
      }
      return obj;
    }),
    uncategorized: items
  };
  arr3 = sortFavoriteGIFCategories(arr);
  return obj;
}
export function pickFavoriteGIFCategoryCover(items, src) {
  let obj5;
  let closure_0 = src;
  let found = items.find((src) => src.src === closure_0);
  if (found == null) {
    const obj = _modDef12;
    found = obj.sample(items);
  }
  if (null != found) {
    const obj2 = { src: null, format: null };
    ({ src: obj3.src, format: obj3.format } = found);
    obj5 = obj2;
  } else {
    obj5 = { src: GifPickerUtils.FAVORITE_GIFS_TILE_FALLBACK_SRC, format: frecency_user_settings.GIFType.IMAGE };
  }
  return obj5;
}
export function addFavoriteGIFCategory(categories, id, arr) {
  if (categories.categories.length >= 100) {
    return false;
  } else {
    categories = categories.categories;
    const obj2 = _modDef12;
    let num = obj2.max(categories.map((order) => order.order));
    if (num == null) {
      num = -1;
    }
    const categories1 = categories.categories;
    const push = categories1.push;
    const obj = { id, name: arr.slice(0, 100), order: num + 1 };
    push(obj);
    return true;
  }
}
export function renameFavoriteGIFCategory(categories, arg1, arr) {
  let closure_0 = arg1;
  categories = categories.categories;
  const found = categories.find((id) => id.id === closure_0);
  let flag = null != found;
  if (flag) {
    found.name = arr.slice(0, 100);
    flag = true;
  }
  return flag;
}
export function deleteFavoriteGIFCategory(categories, arg1) {
  let closure_0 = arg1;
  categories = categories.categories;
  if (categories.some((id) => id.id === closure_0)) {
    const categories1 = categories.categories;
    categories.categories = categories1.filter((id) => id.id !== closure_0);
    const _Object = Object;
    const values = Object.values(categories.gifs);
    for (const item10021 of values) {
      let tmp5 = item10021;
      let categoryIds = item10021.categoryIds;
      if (categoryIds.includes(arg1)) {
        let categoryIds1 = tmp5.categoryIds;
        tmp5.categoryIds = categoryIds1.filter((item) => item !== closure_0);
      }
      continue;
    }
    return true;
  } else {
    return false;
  }
}
export function reorderFavoriteGIFCategories(arg0, arr) {
  let flag = false;
  map = new Map(arr.map((item, index) => {
    const items = [item, index];
    return items;
  }));
  const iter = arg0.categories[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let value = map.get(nextResult.id);
    let tmp4 = value;
    let tmp5 = null != value;
    if (tmp5) {
      tmp5 = tmp4 !== tmp2.order;
    }
    if (tmp5) {
      tmp2.order = tmp4;
      flag = true;
    }
    continue;
  }
  return flag;
}
export function setFavoriteGIFInCategory(categories, url, arg2, arg3) {
  let closure_0 = arg2;
  if (null != categories.gifs[url]) {
    categories = categories.categories;
    if (categories.some((id) => id.id === closure_0)) {
      const categoryIds = tmp2.categoryIds;
      if (categoryIds.includes(arg2) === arg3) {
        return false;
      } else {
        const categoryIds1 = tmp2.categoryIds;
        if (arg3) {
          if (categoryIds1.length >= 100) {
            return false;
          } else {
            const items = [];
            items[HermesBuiltin.arraySpread(items, categories.gifs[url].categoryIds, 0)] = arg2;
            categories.gifs[url].categoryIds = items;
          }
        } else {
          categories.gifs[url].categoryIds = categoryIds1.filter((item) => item !== closure_0);
        }
        return true;
      }
    }
  }
  return false;
}
