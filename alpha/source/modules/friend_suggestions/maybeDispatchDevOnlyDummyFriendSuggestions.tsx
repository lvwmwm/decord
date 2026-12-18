// Module ID: 9931
// Function ID: 9932
// Name: maybeDispatchDevOnlyDummyFriendSuggestions
// Dependencies: [1391, 2]
// Exports: default

// Module 9931 (maybeDispatchDevOnlyDummyFriendSuggestions)
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/friend_suggestions/maybeDispatchDevOnlyDummyFriendSuggestions.tsx");

export default function maybeDispatchDevOnlyDummyFriendSuggestions() {
  let MAX_VALUE = arg0;
  if (arg0 === undefined) {
    const _Number = Number;
    MAX_VALUE = Number.MAX_VALUE;
  }
  const bound = Math.min(Object.values(UserStore.getUsers()).length, MAX_VALUE);
};
