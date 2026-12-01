// Module ID: 19034
// Function ID: 19035
// Name: snowballStemmer
// Dependencies: [19035, 2]
// Exports: snowballStem

// Module 19034 (snowballStemmer)
import stem from "stem" /* 19035 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
