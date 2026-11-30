// Module ID: 5793
// Function ID: 5794
// Name: V6OrEarlierAPIError
// Dependencies: [2, 4865, 5794, 5795, 5796, 5797, 5800, 5801, 5802]

// Module 5793 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 4865 */;
import APIErrorDefault from "APIError" /* 5794 */;
import BillingErrorDefault from "BillingError" /* 5795 */;
import StripeErrorDefault from "StripeError" /* 5796 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 5797 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 5800 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 5801 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 5802 */;
import size from "module_2" /* 2 */;

const UploadVoiceDebugLogsErrorDefault = UploadVoiceDebugLogsError;

const result = size.fileFinishedImporting("errors/index.tsx");
const UploadVoiceDebugLogsError_export = UploadVoiceDebugLogsErrorDefault;

export const V6OrEarlierAPIError = errors_V6OrEarlierAPIErrorDefault;
export const APIError = APIErrorDefault;
export const BillingError = BillingErrorDefault;
export const StripeError = StripeErrorDefault;
export const NativeDispatchError = NativeDispatchErrorDefault;
export const AppliedGuildBoostError = AppliedGuildBoostErrorDefault;
export const ClientOutdatedAcceptGiftError = ClientOutdatedAcceptGiftErrorDefault;
export { UploadVoiceDebugLogsError_export as UploadVoiceDebugLogsError };
export const UploadErrorCodes = UploadVoiceDebugLogsError.UploadErrorCodes;
