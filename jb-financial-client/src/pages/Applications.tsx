import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowLeftRight,
  Link as LinkIcon,
  UserCog,
  UserPlus,
  LucideIcon,
} from "lucide-react";
import DocumentGrid from "../components/sections/funds/DocumentGrid.tsx";
import FundApplicationSection from "../components/sections/funds/FundApplicationSection.tsx";
import {
  applicationCategories,
  CategoryIcon,
  funds,
  isFundCode,
} from "../data/applicationDocuments";

const categoryIcons: Record<CategoryIcon, LucideIcon> = {
  accountOpening: UserPlus,
  transactions: ArrowLeftRight,
  management: UserCog,
  linking: LinkIcon,
};

// Matches the id of the "Submit Your Forms" section
const SUBMIT_SECTION_ID = "upload-applications";

const formCount = (count: number) => `${count} ${count === 1 ? "form" : "forms"}`;

const Applications: React.FC = () => {
  // The selected fund lives in the URL (?fund=VEF) so fund pages can link straight to it
  const [searchParams, setSearchParams] = useSearchParams();
  const fundParam = searchParams.get("fund");
  const selectedFund = isFundCode(fundParam) ? fundParam : "";

  const [selectedCategoryId, setSelectedCategoryId] = useState(
    applicationCategories[0].id,
  );
  const selectedCategory =
    applicationCategories.find((category) => category.id === selectedCategoryId) ||
    applicationCategories[0];

  const handleFundChange = (fundCode: string) => {
    setSearchParams(fundCode ? { fund: fundCode } : {});
  };

  const scrollToSubmitSection = () => {
    document
      .getElementById(SUBMIT_SECTION_ID)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const sidebarLabel =
    "switzer-sb text-xs md:text-sm uppercase tracking-wide text-neutral-light";

  return (
    <>
      <div className="h-[72px]"></div>
      <section className="bg-primary-950 px-4 py-8 md:p-20 2xl:px-40 2xl:py-20 flex flex-col gap-4 md:gap-10 items-center">
        <h3 className="subtitleText text-white text-center">Applications</h3>
        <p className="bodyText text-neutral-lighter text-center">
          Download the forms you need and submit your completed applications,
          all in one place.
        </p>
        <button
          type="button"
          onClick={scrollToSubmitSection}
          className="secondary-button"
        >
          Submit Your Forms
        </button>
      </section>

      <section className="bg-white px-4 pt-12 pb-8 md:px-8 md:pt-20 md:pb-8 lg:px-20 2xl:px-40 2xl:pt-28 2xl:pb-20 flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Filters */}
        <aside className="w-full lg:w-1/5 shrink-0 flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <div className="flex flex-col gap-2">
            <label htmlFor="applications-fund" className={sidebarLabel}>
              Fund
            </label>
            <select
              id="applications-fund"
              value={selectedFund}
              onChange={(e) => handleFundChange(e.target.value)}
              className="px-4 py-3 border border-neutral-lighter focus:border-primary-800 rounded-lg switzer-r text-sm text-neutral-mid w-full bg-white"
            >
              <option value="">Select a Fund</option>
              {funds.map((fund) => (
                <option key={fund.code} value={fund.code}>
                  {fund.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <span className={sidebarLabel}>Categories</span>
            <div className="flex flex-col gap-1">
              {applicationCategories.map((category) => {
                const Icon = categoryIcons[category.icon];
                const isSelected = category.id === selectedCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategoryId(category.id)}
                    aria-pressed={isSelected}
                    className={`flex items-center gap-3 px-3 py-3 rounded-lg border-l-4 text-left transition-colors ${
                      isSelected
                        ? "border-primary-900 bg-off-white text-neutral-dark"
                        : "border-transparent text-neutral-mid hover:bg-off-white"
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0 text-primary-900" />
                    <span className="switzer-md text-sm md:text-base flex-1">
                      {category.title}
                    </span>
                    <span className="switzer-r text-xs text-neutral-light shrink-0">
                      {category.documents.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Documents */}
        <div className="flex-1 min-w-0 flex flex-col gap-4 md:gap-8">
          <div className="flex flex-col gap-1">
            <h2 className="switzer-sb text-lg md:text-2xl text-neutral-dark">
              {selectedCategory.title}
            </h2>
            <p className="switzer-r text-sm md:text-base text-neutral-mid">
              {selectedCategory.description} ·{" "}
              {formCount(selectedCategory.documents.length)}
            </p>
          </div>
          <DocumentGrid
            documents={selectedCategory.documents}
            className="grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
          />
        </div>
      </section>

      <FundApplicationSection
        fundCode={selectedFund}
        onFundChange={handleFundChange}
      />
    </>
  );
};

export default Applications;
