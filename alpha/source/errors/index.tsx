// Module ID: 6008
// Function ID: 6009
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5151, 6009, 6010, 6011, 6012, 6015, 6016, 6017]

// Module 6008 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5151 */;
import APIErrorDefault from "APIError" /* 6009 */;
import BillingErrorDefault from "BillingError" /* 6010 */;
import StripeErrorDefault from "StripeError" /* 6011 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 6012 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 6015 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 6016 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 6017 */;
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
