// Module ID: 8803
// Function ID: 8804
// Name: usePlayStoreOfferIds
// Dependencies: [6204, 563, 2]
// Exports: usePlayStoreOfferIds

// Module 8803 (usePlayStoreOfferIds)
import useStateFromStores from "useStateFromStores" /* 563 */;
import IAPStore from "IAPStore" /* 6204 */;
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
