// Module ID: 10155
// Function ID: 10156
// Name: PremiumFeaturesWumpus
// Dependencies: [19, 1391, 21, 5244, 7326, 10156, 10245, 10246, 10247, 10248, 10249, 5958, 10157, 2]
// Exports: default

// Module 10155 (PremiumFeaturesWumpus)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import FastImageDefault from "FastImage" /* 5958 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7326 */;
import PremiumImages from "PremiumImages" /* 10156 */;
import AssetRegistryDefault from "AssetRegistry" /* 10249 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let importDefault;

let hasOwnProperty;
let items;
let metroImportDefault;
let metroRequire;
let obj2;
const PremiumTypes = PremiumConstants.PremiumTypes;
({ jsx: hasOwnProperty, Fragment: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { clouds: { position: "absolute", top: 0, right: 0 }, wumpus: { position: "absolute", top: 22, right: 22, height: 90 }, wumpusLeft: obj2 };
obj2 = { transform: items };
items = [{ scaleX: -1 }];
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesWumpus.tsx");

export default function PremiumFeaturesWumpus(premiumType) {
  let closure_1;
  let cloudsImageSource;
  let wumpusImageSource;
  premiumType = premiumType.premiumType;
  const tmp = closure_8();
  const tmp2 = useIsWindowLargeDefault();
  importDefault = tmp2;
  const items = [premiumType, tmp2];
  const memo = react.useMemo(() => {
    let obj;
    let tmpResult;
    if (premiumType === PremiumTypes.TIER_0) {
      obj = { wumpusImageSource: PremiumImages.PremiumImages.tier0Wumpus, cloudsImageSource: importDefault(closure_1 ? 10245 : 10246) };
      const obj2 = { wumpusImageSource: PremiumImages.PremiumImages.tier0Wumpus, cloudsImageSource: importDefault(closure_1 ? 10245 : 10246) };
    } else {
      let tmp4;
      if (closure_1) {
        tmp4 = 10247;
      } else {
        tmp4 = 10248;
      }
      obj = { wumpusImageSource: AssetRegistryDefault, cloudsImageSource: tmpResult };
      tmpResult = importDefault(tmp4);
    }
    return obj;
  }, items);
  ({ wumpusImageSource, cloudsImageSource } = memo);
  let tmp4 = closure_7;
  let obj = { style: tmp.clouds, resizeMode: "contain", source: cloudsImageSource };
  const items1 = [closure_5(FastImageDefault, obj), ];
  const items2 = [tmp.wumpus, ];
  let wumpusLeft = premiumType === PremiumTypes.TIER_0;
  const PremiumImage = premiumType(10157).PremiumImage;
  const tmp5 = closure_6;
  const tmp6 = closure_5;
  if (wumpusLeft) {
    wumpusLeft = tmp.wumpusLeft;
  }
  let obj2 = { children: items1 };
  items2[1] = wumpusLeft;
  items1[1] = tmp6(PremiumImage, { style: items2, resizeMode: "contain", image: wumpusImageSource });
  return tmp4(tmp5, obj2);
};
