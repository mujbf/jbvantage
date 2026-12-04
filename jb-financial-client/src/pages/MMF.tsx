import ColumnsSection from "../components/sections/ColumnsSection";
import AccordionSection from "../components/sections/AccordionSection";

import FundHeader from "../components/sections/funds/FundHeader";
import FundDetailsSection from "../components/sections/funds/FundDetailsSection";
import FundStatsSection from "../components/sections/funds/FundStatsSection";
import FundChart2 from "../components/sections/funds/charts/FundChart2";
import FundStewardSection from "../components/sections/funds/FundStewardSection";
import BannerSection from "../components/sections/BannerSection";
import FundDocumentsSection from "../components/sections/funds/FundDocumentsSection";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { SERVER_URL } from "../Constants.tsx";
import { getFundDocuments } from "../data/applicationDocuments";

const MMF: React.FC = () => {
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

  // const groups = [
  //   { title: "30%", description: "YTD Return" },
  //   { title: "30%", description: "12M Return" },
  //   {
  //     title: "15%",
  //     description: "Benchmark 12M Return",
  //   },
  // ];

  const paragraphs = [
    "Set up JB Financial's wealth management operation at in 2011 and has worked in private and institutional fund management since 1996. Christine began her career with TD Bank Financial Group of Canada in mutual funds and retail treasury, moving onto private asset management. In Sri Lanka, she worked in corporate finance at CitiNational Investment Bank, Colombo and has independently advised institutions on setting investment policy.​​",
  ];
  const fundStats = {
    objective: "Regular income and liquidity",
    strategy: "Invest in short-term corporate issues",
    benchmark: "NDBIB-CRISIL 91 Day T-Bill index",
    investment: "‘Investment grade’, short term instruments",
    fundSize: "LKR 18.33 Billion (Dec '24)",
    totalRatio: "0.80% (Dec 31, 2025)",
  };
  const faqData = [
    {
      question: "What is the minimum investment?",
      answer: "LKR 1 Million.",
    },
    {
      question: "What does the fund primarily invest in?",
      answer:
        "Short-term corporate notes like commercial papers, and trust certificates. It may also invest in fixed deposits and treasury bills.",
    },
    {
      question: "Is this fund suitable for risk-averse investors?",
      answer: "Yes, it's designed for investors with low risk tolerance.",
    },
    {
      question: "Are the returns taxable?",
      answer:
        "Yes, returns are subject to taxation based on the investor's residency status, but can change depending on applicable tax laws.",
    },
    {
      question: "How liquid is this fund?",
      answer:
        "The fund is highly liquid and very suitable as a short term investment.",
    },
  ];

  return (
    <>
      <FundHeader
        title="JB Vantage Money Market Fund"
        description="Consider investing in our Money Market Fund as a better alternative to traditional fixed deposits and bank savings accounts."
        tags={["Flexible", "Attractive Returns"]}
      />
      <FundDetailsSection
        heading="Fund Objectives & Strategy"
        highlightText="Objectives & Strategy"
        description={[
          "The JB Vantage Money Market Fund is intended for the short-term investment of excess cash. The amount of income that a unit holder may receive will be largely dependent on the current interest-rate environment. It suits investors who have a short-term savings goal and seek a competitive yield. Withdrawals are speedy, and the fund is a very good alternative to traditional short-term savings options such as savings accounts or fixed deposits.",
          "Compared to rates “locked in” over a longer time horizon, money market funds will generate less income when rates fall due to their shorter time horizon. Conversely, when interest rates rise, money market fund yields tend to rise faster than longer-term maturity products.",
        ]}
        imageUrl="/images/funds/money-market.jpg"
      />
      <FundStatsSection
        fundType="moneyMarket"
        objective={fundStats.objective}
        strategy={fundStats.strategy}
        benchmark={fundStats.benchmark}
        investment={fundStats.investment}
        investmentTooltip="Rated BBB - and above"
        // fundSize={fundStats.fundSize}
        totalRatio={fundStats.totalRatio}
      />
      <FundChart2
        // groups={groups}
        mainTitle="The numbers speak for themselves"
        mainDescription="For more than a decade, we have remained at the forefront of investment management in Sri Lanka. Our continuous growth is testament to our ability to generate healthy returns for our clients."
        primaryButtonText=""
        secondaryButtonText=""
      />
      <FundDocumentsSection
        sectionTitle="Fund Documents"
        description="Explore our current up to date insights on the fund."
        documents={getFundDocuments("MMF", fundDocUrls)}
      />
      <BannerSection
        title="Ready to Invest?"
        description="Download our application forms and submit your completed applications, all in one place."
        buttonText2="Go to Applications"
        buttonLink2="/applications?fund=MMF"
        centerAlign
      />
      <ColumnsSection
        subtitleText="Notes from our Portfolio Manager"
        bodyText="Performance reviews, insights on the economic climate, and more."
        buttonText="View all notes"
        buttonType="primary" // 'primary' | 'secondary'
        buttonLink="/blog"
        blogCategory="Money Market Fund"
        cardType="blog"
        alignText="left" // Change to "left" or "center"
      />
      <FundStewardSection
        name="Christine Dias Bandaranaike, CFA"
        designation="Portfolio Manager & CEO"
        imageSrc="/images/team/christine.png"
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

export default MMF;
