import ColumnsSection from "../components/sections/ColumnsSection.tsx";
import AccordionSection from "../components/sections/AccordionSection.tsx";

import FundHeader from "../components/sections/funds/FundHeader.tsx";
import FundDetailsSection from "../components/sections/funds/FundDetailsSection.tsx";
import FundStatsSection from "../components/sections/funds/FundStatsSection.tsx";
import FundChart4 from "../components/sections/funds/charts/FundChart4.tsx";
import FundStewardSection from "../components/sections/funds/FundStewardSection.tsx";
import BannerSection from "../components/sections/BannerSection.tsx";
import FundDocumentsSection from "../components/sections/funds/FundDocumentsSection.tsx";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { SERVER_URL } from "../Constants.tsx";
import { getFundDocuments } from "../data/applicationDocuments";

const COF: React.FC = () => {
  const [fundDocUrls, setFundDocUrls] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchDocumentUrls = async () => {
      try {
        const response = await axios.get(`${SERVER_URL}/api/fund-doc-urls`);
        setFundDocUrls(response.data);
      } catch (error) {
        console.error("Error fetching document URL:", error);
      }
    };

    fetchDocumentUrls();
  }, []);

  const paragraphs = [
    "Sashika joined JB Financial as CIO in 2023, bringing 14 years of experience in the Sri Lankan investment industry. He began his career at Guardian Fund Management, where he progressed from Investment Analyst to Portfolio Manager over nine years. He then joined Capital Alliance, managing Unit Trusts, followed by a role at the Softlogic Group, where he managed insurance portfolio investments and oversaw Unit Trusts and private client assets.",
    "Sashika holds a BSc in Business Administration from the University of Sri Jayawardenepura and is a finalist of the Chartered Institute of Management Accounting. He is currently pursuing the CFA designation.",
  ];

  const fundStats = {
    objective: "Higher risk adjusted returns and liquidity",
    strategy: "Invest in long and short term debt instruments",
    benchmark: "NDBIB-CRISIL 365 Day T-Bill Index",
    investment: "'Investment grade', short and long term instruments",
    totalRatio: "N/A",
  };

  const faqData = [
    {
      question: "What is the minimum investment?",
      answer: "LKR 100,000.",
    },
    {
      question: "What does the fund primarily invest in?",
      answer:
        "The Fund invests in a diversified mix of short- and long-term government and corporate debt instruments, including deposits and money market securities.",
    },
    {
      question: "Is this fund suitable for risk-averse investors?",
      answer: "Yes, it's designed for investors with medium-risk tolerance.",
    },
    {
      question: "Are the returns taxable?",
      answer:
        "Yes, returns are subject to taxation based on the investor's residency status, but can change depending on applicable tax laws.",
    },
    {
      question: "How liquid is this fund?",
      answer:
        "The Fund offers regular liquidity with redemptions processed within a few business days, making it suitable for investors with a medium-term investment horizon.",
    },
  ];

  return (
    <>
      <FundHeader
        title="JB Vantage Credit Opportunity Fund"
        description="Consider investing in the JBF Credit Opportunity Fund as a compelling alternative to traditional fixed-income investments, offering enhanced yield potential through carefully selected credit opportunities backed by rigorous research and disciplined risk management."
        tags={["Flexible", "Attractive risk-adjusted returns"]}
      />
      <FundDetailsSection
        heading="Fund Objectives & Strategy"
        highlightText="Objectives & Strategy"
        description={[
          "The JB Vantage Credit Opportunity Fund is designed for investors seeking higher income potential than traditional savings products through exposure to carefully selected credit instruments. The Fund invests in a diversified mix of short- and long-term interest-bearing securities and is suited to investors with a medium-term horizon who are comfortable with moderate risk. With no penalty on withdrawals and access to competitive market-linked yields, the Fund presents a flexible alternative to fixed deposits and other fixed-income investments.",
          "Because the Fund invests across different maturities, returns may vary with movements in interest rates and credit conditions. Short-term instruments tend to reprice more quickly when rates change, while longer-term holdings may experience valuation movements, resulting in periodic fluctuations in unit prices.",
        ]}
        imageUrl="/images/funds/credit-opportunity.jpeg"
      />
      <FundStatsSection
        fundType="creditOpportunity"
        objective={fundStats.objective}
        strategy={fundStats.strategy}
        benchmark={fundStats.benchmark}
        investment={fundStats.investment}
        totalRatio={fundStats.totalRatio}
      />
      <FundChart4
        mainTitle="The numbers speak for themselves"
        mainDescription="For more than a decade, we have remained at the forefront of investment management in Sri Lanka. Our continuous growth is testament to our ability to generate healthy returns for our clients."
        primaryButtonText=""
        secondaryButtonText=""
      />
      <FundDocumentsSection
        sectionTitle="Fund Documents"
        description="Explore our current up to date insights on the fund."
        documents={getFundDocuments("COF", fundDocUrls)}
      />
      <BannerSection
        title="Ready to Invest?"
        description="Download our application forms and submit your completed applications, all in one place."
        buttonText2="Go to Applications"
        buttonLink2="/applications?fund=COF"
        centerAlign
      />
      <ColumnsSection
        subtitleText="Notes from our Portfolio Manager"
        bodyText="Performance reviews, insights on the economic climate, and more."
        buttonText="View all notes"
        buttonLink="/blog"
        blogCategory="Credit Opportunity Fund" // TODO: Confirm blog category name
        buttonType="primary"
        cardType="blog"
        alignText="left"
      />
      <FundStewardSection
        name="Sashika Wickremaratne"
        designation="Chief Investment Officer"
        imageSrc="/images/team/sashika.png"
        paragraphs={paragraphs}
      />
      <AccordionSection
        title="Frequently Asked Questions"
        highlightedText="Questions"
        description="Here are some of the most common questions about our services."
        accordionType="faq"
        accordionProps={{ faqs: faqData }}
      />
      <ColumnsSection
        subtitleText="Contact Us"
        bodyText=""
        buttonText=""
        buttonType="primary"
        cardType="contact"
        alignText="left"
      />
    </>
  );
};

export default COF;
