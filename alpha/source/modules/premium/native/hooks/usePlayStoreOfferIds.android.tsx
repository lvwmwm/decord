// Module ID: 8801
// Function ID: 8802
// Name: usePlayStoreOfferIds
// Dependencies: [6202, 563, 2]
// Exports: usePlayStoreOfferIds

// Module 8801 (usePlayStoreOfferIds)
import useStateFromStores from "useStateFromStores" /* 563 */;
import IAPStore from "IAPStore" /* 6202 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/hooks/usePlayStoreOfferIds.android.tsx");

export function usePlayStoreOfferIds() {
  let obj = useStateFromStores;
  const items = [IAPStore];
  return obj.useStateFromStoresObject(items, () => {
    const obj = { isFetchingProducts: IAPStore.isFetchingProducts(), offerIds: IAPStore.getOfferIds() };
    return obj;
  }).offerIds;
}
