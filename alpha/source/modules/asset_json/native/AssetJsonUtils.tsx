// Module ID: 1117
// Function ID: 1118
// Name: AssetJsonUtils
// Dependencies: [5, 17, 1118, 1120, 1121, 1122, 1123, 1124, 1125, 1126, 1127, 1128, 1129, 1130, 1131, 1132, 1133, 1134, 1135, 1136, 1137, 1138, 1139, 1140, 1141, 1142, 1143, 1144, 1145, 1146, 1147, 1148, 1149, 1119, 1150, 2]
// Exports: loadDeliveredJsonAsset, loadJsonAssetSync, loadLottieJson, waitForLottieJson

// Module 1117 (AssetJsonUtils)
import react_native from "react-native" /* 17 */;
import AssetRegistry2 from "AssetRegistry" /* 1118 */;
import AssetRegistry3 from "AssetRegistry" /* 1120 */;
import AssetRegistry4 from "AssetRegistry" /* 1121 */;
import AssetRegistry5 from "AssetRegistry" /* 1122 */;
import AssetRegistry6 from "AssetRegistry" /* 1123 */;
import AssetRegistry7 from "AssetRegistry" /* 1124 */;
import AssetRegistry8 from "AssetRegistry" /* 1125 */;
import AssetRegistry9 from "AssetRegistry" /* 1126 */;
import AssetRegistry10 from "AssetRegistry" /* 1127 */;
import AssetRegistry11 from "AssetRegistry" /* 1128 */;
import AssetRegistry12 from "AssetRegistry" /* 1129 */;
import AssetRegistry13 from "AssetRegistry" /* 1130 */;
import AssetRegistry14 from "AssetRegistry" /* 1131 */;
import AssetRegistry15 from "AssetRegistry" /* 1132 */;
import AssetRegistry16 from "AssetRegistry" /* 1133 */;
import AssetRegistry17 from "AssetRegistry" /* 1134 */;
import AssetRegistry18 from "AssetRegistry" /* 1135 */;
import AssetRegistry19 from "AssetRegistry" /* 1136 */;
import AssetRegistry20 from "AssetRegistry" /* 1137 */;
import AssetRegistry21 from "AssetRegistry" /* 1138 */;
import AssetRegistry22 from "AssetRegistry" /* 1139 */;
import AssetRegistry23 from "AssetRegistry" /* 1140 */;
import AssetRegistry24 from "AssetRegistry" /* 1141 */;
import AssetRegistry25 from "AssetRegistry" /* 1142 */;
import AssetRegistry26 from "AssetRegistry" /* 1143 */;
import AssetRegistry27 from "AssetRegistry" /* 1144 */;
import AssetRegistry28 from "AssetRegistry" /* 1145 */;
import AssetRegistry29 from "AssetRegistry" /* 1146 */;
import AssetRegistry30 from "AssetRegistry" /* 1147 */;
import AssetRegistry31 from "AssetRegistry" /* 1148 */;
import react_nativeDefault from "react-native" /* 1149 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c5, c6;

let obj = function _loadDeliveredJsonAsset() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    let closure_1 = value;
    if (c6 === 2) {
      c6 = 3;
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
      let c4;
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_3 = tmp;
            c4 = 1;
            c5 = 3;
            c6 = 1;
            const obj5 = { value: loadJsonAsset(closure_0), done: false };
            return obj5;
          }
        } else {
          let obj3;
          if (1 === c5) {
            c4 = 0;
            obj3 = closure_131_1(closure_131_2[34]);
            c5 = 2;
            c6 = 1;
            const obj6 = { value: obj3.fetchOnDemandResource(closure_1), done: false };
            return obj6;
          } else if (2 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              let tmp5 = null;
              if (value) {
                obj3 = closure_131_7;
                tmp5 = closure_131_7(closure_0);
              }
              c6 = 3;
              const obj8 = { value: tmp5, done: true };
              return obj8;
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            c4 = 0;
            c6 = 3;
            obj = { value, done: true };
            return obj;
          }
        }
      } catch (tmp17) {
        if (0 === c4) {
          c6 = 3;
          throw tmp17;
        } else {
          c5 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function loadJsonAsset(arg0) {
  return obj(...arguments);
}
obj = function _loadJsonAsset() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj4;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c5 === 2) {
      c5 = 3;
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
        let flag;
        let uri;
        let closure_3;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let c3 = 0;
            let closure_2 = tmp;
            flag = closure_1;
            if (closure_1 === undefined) {
              flag = true;
            }
            uri = undefined;
            closure_3 = undefined;
            value = undefined;
            c4 = 1;
            c5 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            if (null != closure_131_5[closure_0]) {
              const tmp18 = flag;
              if (tmp18) {
                c5 = 3;
                const obj6 = { value: closure_131_5[closure_0], done: true };
                return obj6;
              }
            }
            uri = closure_131_4.resolveAssetSource(closure_0).uri;
            c4 = 2;
            c5 = 1;
            const obj7 = { value: obj4.readAsset(uri, "utf8"), done: false };
            obj4 = closure_131_1(closure_131_2[32]);
            return obj7;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          closure_3 = value;
          if (null == closure_3) {
            c5 = 3;
            return { value: null, done: true };
          } else {
            if (null != closure_131_5[closure_0]) {
              const tmp6 = flag;
              if (tmp6) {
                c5 = 3;
                const obj9 = { value: closure_131_5[closure_0], done: true };
                return obj9;
              }
            }
            const _JSON = JSON;
            value = JSON.parse(closure_3);
            closure_131_5[closure_0] = value;
            c5 = 3;
            obj = { value, done: true };
            return obj;
          }
        }
      } catch (tmp30) {
        c5 = 3;
        throw tmp30;
      }
    }
  });
  return obj(...arguments);
};
const Image = react_native.Image;
obj = {
  i18n_bg() {
    return loadJsonAsset(AssetRegistry2);
  },
  i18n_cs() {
    return loadJsonAsset(AssetRegistry3);
  },
  i18n_da() {
    return loadJsonAsset(AssetRegistry4);
  },
  i18n_de() {
    return loadJsonAsset(AssetRegistry5);
  },
  i18n_el() {
    return loadJsonAsset(AssetRegistry6);
  },
  i18n_enGB() {
    return loadJsonAsset(AssetRegistry7);
  },
  i18n_esES() {
    return loadJsonAsset(AssetRegistry8);
  },
  i18n_es419() {
    return loadJsonAsset(AssetRegistry9);
  },
  i18n_fi() {
    return loadJsonAsset(AssetRegistry10);
  },
  i18n_fr() {
    return loadJsonAsset(AssetRegistry11);
  },
  i18n_hr() {
    return loadJsonAsset(AssetRegistry12);
  },
  i18n_hu() {
    return loadJsonAsset(AssetRegistry13);
  },
  i18n_it() {
    return loadJsonAsset(AssetRegistry14);
  },
  i18n_ja() {
    return loadJsonAsset(AssetRegistry15);
  },
  i18n_ko() {
    return loadJsonAsset(AssetRegistry16);
  },
  i18n_lt() {
    return loadJsonAsset(AssetRegistry17);
  },
  i18n_nl() {
    return loadJsonAsset(AssetRegistry18);
  },
  i18n_no() {
    return loadJsonAsset(AssetRegistry19);
  },
  i18n_pl() {
    return loadJsonAsset(AssetRegistry20);
  },
  i18n_ptBR() {
    return loadJsonAsset(AssetRegistry21);
  },
  i18n_ro() {
    return loadJsonAsset(AssetRegistry22);
  },
  i18n_ru() {
    return loadJsonAsset(AssetRegistry23);
  },
  i18n_svSE() {
    return loadJsonAsset(AssetRegistry24);
  },
  i18n_th() {
    return loadJsonAsset(AssetRegistry25);
  },
  i18n_tr() {
    return loadJsonAsset(AssetRegistry26);
  },
  i18n_uk() {
    return loadJsonAsset(AssetRegistry27);
  },
  i18n_vi() {
    return loadJsonAsset(AssetRegistry28);
  },
  i18n_zhCN() {
    return loadJsonAsset(AssetRegistry29);
  },
  i18n_zhTW() {
    return loadJsonAsset(AssetRegistry30);
  },
  i18n_hi() {
    return loadJsonAsset(AssetRegistry31);
  }
};
let closure_5 = {};
const result = size.fileFinishedImporting("modules/asset_json/native/AssetJsonUtils.tsx");

export const jsonAssets = obj;
export function loadJsonAssetSync(channelIcon) {
  if (null != closure_5[channelIcon]) {
    return closure_5[channelIcon];
  } else {
    obj = react_nativeDefault;
    const assetSync = obj.readAssetSync(Image.resolveAssetSource(channelIcon).uri, "utf8");
    if (null == assetSync) {
      return null;
    } else {
      const _JSON = JSON;
      const parsed = JSON.parse(assetSync);
      closure_5[channelIcon] = parsed;
      return parsed;
    }
  }
}
export function loadLottieJson(source) {
  let tmp = typeof source === "number";
  if (typeof source === "number") {
    const obj2 = (function getAssetRegistry() {
      const AssetRegistry = closure_0(obj[1]).AssetRegistry;
      const tmp = closure_0;
      const tmp2 = obj;
      if (null != AssetRegistry) {
        return AssetRegistry;
      } else {
        try {
          return tmp(tmp2[33]);
        } catch (err) {
          return null;
        }
      }
    })();
    let type;
    if (obj2 != null) {
      const assetByID = obj2.getAssetByID(source);
      if (assetByID != null) {
        type = assetByID.type;
      }
    }
    tmp = "lottiejson" === type;
  }
  let tmp4 = source;
  if (tmp) {
    let tmp11;
    if (null != closure_5[source]) {
      tmp11 = tmp5[source];
    } else {
      obj = react_nativeDefault;
      const assetSync = obj.readAssetSync(Image.resolveAssetSource(source).uri, "utf8");
      tmp11 = null;
      if (null != assetSync) {
        const _JSON = JSON;
        const parsed = JSON.parse(assetSync);
        closure_5[source] = parsed;
        tmp11 = parsed;
      }
    }
    tmp4 = tmp11;
  }
  return tmp4;
}
export function waitForLottieJson(source, arg1) {
  function wait() {
    return obj(...arguments);
  }
  let closure_0 = arg1;
  obj = function _wait() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let v1;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c2;
        try {
          c3 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_0 = tmp;
              c2 = 1;
              const obj2 = c1(c2[34]);
              c1 = 2;
              c3 = 1;
              const obj5 = { value: obj2.fetchOnDemandResource("lottie"), done: false };
              return obj5;
            }
          } else {
            if (1 === tmp4) {
              c2 = 0;
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 0;
              c3 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              const tmp5 = value && closure_128_1;
              if (tmp5) {
                closure_128_0();
              }
              c2 = 0;
            }
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp12) {
          if (0 === c2) {
            c3 = 3;
            throw tmp12;
          } else {
            c1 = 1;
          }
        }
      }
    });
    return obj(...arguments);
  };
  let tmp = typeof source === "number";
  if (typeof source === "number") {
    obj = (function getAssetRegistry() {
      const AssetRegistry = closure_0(obj[1]).AssetRegistry;
      const tmp = closure_0;
      const tmp2 = obj;
      if (null != AssetRegistry) {
        return AssetRegistry;
      } else {
        try {
          return tmp(tmp2[33]);
        } catch (err) {
          return null;
        }
      }
    })();
    let type;
    if (obj != null) {
      const assetByID = obj.getAssetByID(source);
      if (assetByID != null) {
        type = assetByID.type;
      }
    }
    tmp = "lottiejson" === type;
  }
  if (tmp) {
    const tmp4 = closure_5;
    let tmp5 = null;
    tmp = null == closure_5[source];
  }
  let c1 = tmp;
  if (c1) {
    wait();
  }
  return () => {
    c1 = false;
  };
}
export function loadDeliveredJsonAsset(AssetRegistry, emoji_terms) {
  return obj(...arguments);
}
export { loadJsonAsset };
