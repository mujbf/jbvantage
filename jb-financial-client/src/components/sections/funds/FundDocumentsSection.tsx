import React from "react";
import DocumentGrid, { Document } from "./DocumentGrid";

interface FundDocumentsSectionProps {
  sectionTitle: string;
  description: string;
  documents: Document[];
}

const FundDocumentsSection: React.FC<FundDocumentsSectionProps> = ({
  sectionTitle,
  description,
  documents,
}) => {
  return (
    <section className="bg-white px-4 py-8 md:p-8 lg:px-20 2xl:px-40 2xl:py-20 flex flex-col gap-4 md:gap-16">
      <h4 className="subtitleText text-neutral-mid">{sectionTitle}</h4>
      <p className="bodyText text-neutral-mid">{description}</p>
      <DocumentGrid documents={documents} />
    </section>
  );
};

export default FundDocumentsSection;
