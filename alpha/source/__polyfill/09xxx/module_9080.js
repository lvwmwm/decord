// Module ID: 9080
// Function ID: 9081
// Dependencies: [9070, 5489, 9066, 9081]

// Module 9080
import normalizeColor from "normalizeColor" /* 9066 */;
import _mod9070 from "module_9070" /* 9070 */;
import _mod9081 from "module_9081" /* 9081 */;
import "module_5489";
import module_5489_mod from "module_5489" /* 5489 */;

let items1;
let module_5489;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5489.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5489.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5489.bool, spellCheck: module_5489.bool, autoFocus: module_5489.bool, allowFontScaling: module_5489.bool, maxFontSizeMultiplier: module_5489.number, editable: module_5489.bool, keyboardType: module_5489.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5489.oneOf(["default", "light", "dark"]), returnKeyType: module_5489.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5489.string, maxLength: module_5489.number, numberOfLines: module_5489.number, disableFullscreenUI: module_5489.bool, enablesReturnKeyAutomatically: module_5489.bool, multiline: module_5489.bool, textBreakStrategy: module_5489.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5489.func, onFocus: module_5489.func, onChange: module_5489.func, onChangeText: module_5489.func, onContentSizeChange: module_5489.func, onTextInput: module_5489.func, onEndEditing: module_5489.func, onSelectionChange: module_5489.func, onSubmitEditing: module_5489.func, onKeyPress: module_5489.func, onLayout: module_5489.func, onScroll: module_5489.func, placeholder: module_5489.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5489.bool, secureTextEntry: module_5489.bool, selectionColor: normalizeColor, selection: module_5489.shape(obj2), value: module_5489.string, defaultValue: module_5489.string, clearButtonMode: module_5489.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5489.bool, selectTextOnFocus: module_5489.bool, blurOnSubmit: module_5489.bool, style: _mod9081.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5489.string, inlineImagePadding: module_5489.number, rejectResponderTermination: module_5489.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5489.bool, contextMenuHidden: module_5489.bool, inputAccessoryViewID: module_5489.string, textContentType: module_5489.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5489.bool };
const module_9070 = Object.assign(_mod9070);
module_5489 = module_5489_mod;
obj2 = { start: module_5489.number.isRequired, end: module_5489.number };
module_5489 = module_5489_mod;
oneOfType = module_5489.oneOfType;
module_5489 = module_5489_mod;
items1 = [module_5489.oneOf(items), ];
module_5489 = module_5489_mod;
const arrayOf = module_5489.arrayOf;
module_5489 = module_5489_mod;
items1[1] = arrayOf(module_5489.oneOf(items));
module_5489 = module_5489_mod;

export default obj;
