// Documents shown on the Applications page

export type FundCode = "VEF" | "MMF" | "SGF" | "COF";

export interface FundDocument {
  title: string;
  fileType: string;
  fileSize: string;
  tags: string[];
  buttonText: string;
  filePath: string;
  imagePath: string; // Fallback cover when one can't be generated from the PDF
}

// Factsheet and historical unit price URLs come from /api/fund-doc-urls,
// keyed by `${urlKey}` and `${urlKey}2`
export const funds: { code: FundCode; name: string; urlKey: string }[] = [
  { code: "VEF", name: "JB Vantage Value Equity Fund", urlKey: "valueEquityFundUrl" },
  { code: "MMF", name: "JB Vantage Money Market Fund", urlKey: "moneyMarketFundUrl" },
  { code: "SGF", name: "JB Vantage Short Term Gilt Fund", urlKey: "shortTermGiltFundUrl" },
  { code: "COF", name: "JB Vantage Credit Opportunity Fund", urlKey: "creditOpportunityFundUrl" },
];

export const isFundCode = (value: string | null): value is FundCode =>
  funds.some((fund) => fund.code === value);

const doc = (
  title: string,
  tag: string,
  filePath: string,
  imagePath: string,
  buttonText = "View Document",
): FundDocument => ({
  title,
  fileType: "PDF",
  fileSize: "3.9MB",
  tags: [tag],
  buttonText,
  filePath,
  imagePath,
});

// Forms shared by all funds
const forms = {
  applicationChecklist: doc(
    "Application Checklist",
    "Check whether your application is complete.",
    "/docs/sgf/application_checklist.pdf", // Same file for every fund
    "/images/documents/ac.jpg",
  ),
  applicationForm: doc(
    "Application Form",
    "So we can get to know you.",
    "/docs/application_form.pdf",
    "/images/documents/pf.jpg",
  ),
  kycForm: doc(
    "KYC Form",
    "KYC Form for JB Vantage Unit Holders",
    "/docs/kyc_compliance_f.pdf",
    "/images/documents/kyc.jpg",
  ),
  purchaseForm: doc(
    "Purchase Form",
    "Purchase units of the fund.",
    "/docs/editable/pf.pdf",
    "/docs/new/purchase-form.PNG",
  ),
  redemptionForm: doc(
    "Redemption Form",
    "Redeem units of the fund.",
    "/docs/editable/rf.pdf",
    "/docs/new/redemption-form.PNG",
  ),
  switchForm: doc(
    "Switch Form",
    "Switch investments from one fund to another.",
    "/docs/editable/sf.pdf",
    "/docs/new/switch-form.PNG",
  ),
  nomineeForm: doc(
    "Nominee Form",
    "JBF Nominee Form",
    "/docs/editable/nf.pdf",
    "/images/documents/nominee.jpg",
  ),
  beneficialOwnershipForm: doc(
    "Beneficial Ownership Form",
    "Declaration of beneficial ownership.",
    "/docs/editable/bof.pdf",
    "/images/documents/bof.jpg",
  ),
  accountLinkIndividual: doc(
    "Account Link Agreement (Individual)",
    "Link your JB Securities account (individuals).",
    "/docs/editable/alai.pdf",
    "/images/documents/alai.jpg",
  ),
  accountLinkCorporate: doc(
    "Account Link Agreement (Corporate)",
    "Link your JB Securities account (corporates).",
    "/docs/editable/alac.pdf",
    "/images/documents/alac.jpg",
  ),
};

export type CategoryIcon = "accountOpening" | "transactions" | "management" | "linking";

export const applicationCategories: {
  id: string;
  title: string;
  description: string;
  icon: CategoryIcon;
  documents: FundDocument[];
}[] = [
  {
    id: "account-opening",
    title: "Account Opening",
    description: "Get started with JB Financial.",
    icon: "accountOpening",
    documents: [
      forms.applicationChecklist,
      forms.applicationForm,
      forms.kycForm,
      forms.purchaseForm,
    ],
  },
  {
    id: "investment-transactions",
    title: "Investment Transactions",
    description: "Purchase, redeem or switch your investments.",
    icon: "transactions",
    documents: [forms.purchaseForm, forms.redemptionForm, forms.switchForm],
  },
  {
    id: "account-management",
    title: "Account Management",
    description: "Manage your account information.",
    icon: "management",
    documents: [forms.nomineeForm, forms.beneficialOwnershipForm],
  },
  {
    id: "account-linking",
    title: "Account Linking",
    description: "Link individual or corporate accounts.",
    icon: "linking",
    documents: [forms.accountLinkIndividual, forms.accountLinkCorporate],
  },
];

// Documents specific to each fund
const fundSpecificDocuments: Record<
  FundCode,
  {
    factsheetImage: string;
    memorandum: FundDocument;
    trustDeed: FundDocument;
    pricesImage: string;
  }
> = {
  VEF: {
    factsheetImage: "/images/documents/vef-mf.jpg",
    memorandum: doc(
      "Explanatory Memorandum",
      "A detailed overview of fund specifics.",
      "/docs/vef/explanatory_memorandum.pdf",
      "/images/documents/vef-em.jpg",
    ),
    trustDeed: doc(
      "Trust Deed",
      "Trust Deed for the fund.",
      "/docs/vef/trust_deed.pdf",
      "/images/documents/td.jpg",
    ),
    pricesImage: "/images/documents/vef-hup.jpg",
  },
  MMF: {
    factsheetImage: "/images/documents/mmf-mf.jpg",
    memorandum: doc(
      "KIID - Key Investor Information Document",
      "A detailed overview of fund specifics.",
      "/docs/mmf/explanatory_memorandum_25.pdf",
      "/images/documents/mmf-em-2025-2.png",
    ),
    trustDeed: doc(
      "Trust Deed",
      "Trust Deed for the fund.",
      "/docs/mmf/trust_deed.pdf",
      "/images/documents/td.jpg",
    ),
    pricesImage: "/images/documents/mmf-hup.jpg",
  },
  SGF: {
    factsheetImage: "/images/documents/sgf-mf.jpg",
    memorandum: doc(
      "Explanatory Memorandum",
      "A detailed overview of fund specifics.",
      "/docs/sgf/explanatory_memorandum.pdf",
      "/images/documents/sgf-em.jpg",
    ),
    trustDeed: doc(
      "Trust Deed",
      "Trust Deed for the fund.",
      "/docs/sgf/trust_deed.pdf",
      "/images/documents/td.jpg",
    ),
    pricesImage: "/images/documents/sgf-hup.jpg",
  },
  COF: {
    factsheetImage: "/images/documents/cof-mf.PNG",
    memorandum: doc(
      "Explanatory Memorandum",
      "A detailed overview of fund specifics.",
      "/docs/cof/cof-kiid.pdf",
      "/docs/cof/cof-kiid.PNG",
    ),
    trustDeed: doc(
      "Trust Deed",
      "Trust Deed for the fund.",
      "/docs/cof/cof-trust-deed.pdf",
      "/docs/cof/cof-trust-deed.PNG",
    ),
    pricesImage: "/images/documents/cof-hup.jpg",
  },
};

// The fund's own documents, in the order the fund pages showed them
export const getFundDocuments = (
  code: FundCode,
  urls: Record<string, string>,
): FundDocument[] => {
  const fund = funds.find((item) => item.code === code)!;
  const specific = fundSpecificDocuments[code];
  return [
    doc(
      "Monthly Factsheet",
      "Latest monthly factsheet for the fund.",
      urls[fund.urlKey] || "",
      specific.factsheetImage,
    ),
    specific.memorandum,
    specific.trustDeed,
    doc(
      "Historical Unit Prices",
      "Historical unit price sheet of the fund.",
      urls[`${fund.urlKey}2`] || "",
      specific.pricesImage,
      "Download File",
    ),
  ];
};
