/** Turns SDS filenames (public/PDFs) into the records shown on /sds. */

export const SDS_MANUFACTURERS = [
  { id: 'vertech', name: 'Vertech' },
  { id: 'chemquest', name: 'ChemQuest' },
  { id: 'simoniz', name: 'Simoniz' },
] as const;

export const SDS_CATEGORIES = [
  'Pre-Treatment',
  'Wash Chemicals',
  'Finishing Products',
  'Specialty Solutions',
  'Equipment Cleaners',
  'Other',
] as const;

export interface SDSDocument {
  fileName: string;
  name: string;
  category: (typeof SDS_CATEGORIES)[number];
  manufacturer: (typeof SDS_MANUFACTURERS)[number]['id'];
  url: string;
}

// The filename prefix identifies the manufacturer: V_ Vertech, C_ ChemQuest, S_ Simoniz.
const manufacturerOf = (fileName: string): SDSDocument['manufacturer'] => {
  const prefix = fileName.charAt(0).toUpperCase();
  if (prefix === 'V') return 'vertech';
  if (prefix === 'S') return 'simoniz';
  return 'chemquest';
};

const productName = (fileName: string) =>
  fileName
    .replace(/^[VCS]_SDS_US_en_/, '')
    .replace(/^[VCS]_/, '')
    .replace(/\.pdf$/i, '')
    .replace(/_\d{4}-\d{2}-\d{2}$/, '')
    .replace(/_\d{2}-\d{5}/, '')
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const categoryOf = (fileName: string): SDSDocument['category'] => {
  const lower = fileName.toLowerCase();
  const has = (...words: string[]) => words.some((word) => lower.includes(word));

  if (has('presoak', 'prep')) return 'Pre-Treatment';
  if (has('wash', 'detergent', 'soap', 'suds')) return 'Wash Chemicals';
  if (has('wax', 'shine', 'polish', 'finish', 'seal', 'protect')) return 'Finishing Products';
  if (has('tire', 'wheel', 'foam', 'triple')) return 'Specialty Solutions';
  if (has('clean', 'degreaser', 'strip')) return 'Equipment Cleaners';
  return 'Other';
};

export const toSDSDocuments = (fileNames: string[]): SDSDocument[] =>
  fileNames
    .map((fileName) => ({
      fileName,
      name: productName(fileName),
      category: categoryOf(fileName),
      manufacturer: manufacturerOf(fileName),
      url: `/PDFs/${encodeURIComponent(fileName)}`,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }));
