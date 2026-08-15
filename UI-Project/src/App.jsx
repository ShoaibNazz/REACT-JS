import { useState } from 'react'
import Presentation from './Components/Pages/Presentation'
import Outcome from './Components/Pages/Outcome';
import Result from './Components/Pages/Results';
import MarketSection from './Components/MarketSection';





function App() {

  /* -------------------------------  
        Section 1 Cards Array
   -------------------------------*/

  const UserCards = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1604843833528-2cfa79394344?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Smart Digital Banking",
      intro:
        "Experience secure digital banking with instant money transfers, bill payments, budgeting tools, and seamless account management from any device anytime.",
      tags: "Security",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Online Payments",
      intro:
        "Manage your finances efficiently using fast online payments, real-time transaction tracking, automated savings, and personalized financial insights every single day.",
      tags: "Transfers",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=https://plus.unsplash.com/premium_photo-1683880731602-4f4755d6d9e8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Secure Transactions",
      intro:
        "Protect your financial information with advanced encryption, multi-factor authentication, fraud detection, and reliable banking services available twenty-four hours daily.",
      tags: "Satisfied",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=https://plus.unsplash.com/premium_photo-1661591371928-abfb75ac0450?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Digital Wallet",
      intro:
        "Use your digital wallet for contactless payments, quick transfers, expense tracking, cashback rewards, and effortless money management wherever you travel.",
      tags: "Cashless",
    },
    {
      id: 5,
      image:
        "https://plus.unsplash.com/premium_photo-1661638461961-d8dbc7e886d5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDUyfHx8ZW58MHx8fHx8",
      title: "Financial Growth",
      intro:
        "Achieve your financial goals through intelligent budgeting, investment tracking, personalized recommendations, secure banking, and detailed spending analytics with confidence.",
      tags: "Analytics",
    },
  ];

  /* -------------------------------  
        Section 2 Cards Array
   -------------------------------*/

  const bankingCards = [
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=600",
      title: "Mobile Banking",
      intro:
        "Access your bank account instantly through mobile banking, monitor transactions, transfer funds, and receive secure notifications with complete convenience.",
      tags: "Access"
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=600",
      title: "Smart Savings",
      intro:
        "Build healthy financial habits using automated savings, spending reports, personalized goals, and intelligent budgeting features designed for modern banking.",
      tags: "Savings"
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600",
      title: "Instant Transfers",
      intro:
        "Send money quickly between accounts with instant transfers, secure verification, transaction history, and reliable banking services available every day.",
      tags: "Transfer"
    },
    {
      id: 9,
      image: "https://images.unsplash.com/photo-1518186233392-c232efbf2373?w=600",
      title: "Secure Finance",
      intro:
        "Enjoy peace of mind with encrypted banking, account monitoring, fraud prevention, and trusted financial tools for daily money management.",
      tags: "Trust"
    },
    {
      id: 10,
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600",
      title: "Digital Payments",
      intro:
        "Complete everyday purchases using digital payments, contactless technology, instant confirmations, and secure processing for a smooth banking experience.",
      tags: "Cashless"
    },
  ];


  /* -------------------------------  
        Section 3 Cards Array
   -------------------------------*/

  const resultCards = [
    {
      id: 11,
      image: "https://images.unsplash.com/photo-1549421263-6064833b071b?w=600",
      title: "Investment Hub",
      intro:
        "Track investments, analyze market trends, manage portfolios, and make informed financial decisions using powerful digital banking features effortlessly.",
      tags: "Portfolio"
    },
    {
      id: 12,
      image: "https://images.unsplash.com/photo-1580048915913-4f8f5cb481c4?w=600",
      title: "Account Control",
      intro:
        "Take complete control of your accounts with balance tracking, payment scheduling, security settings, and personalized financial management tools online.",
      tags: "Control"
    },
    {
      id: 13,
      image: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=600",
      title: "Bank Anywhere",
      intro:
        "Perform secure banking operations anywhere with mobile access, instant payments, digital statements, and advanced customer support whenever required.",
      tags: "Anywhere"
    },
    {
      id: 14,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
      title: "Money Insights",
      intro:
        "Understand your spending habits through smart analytics, categorized expenses, monthly reports, and personalized recommendations for better financial planning.",
      tags: "Insights"
    },
    {
      id: 15,
      image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600",
      title: "Future Banking",
      intro:
        "Discover innovative banking solutions with artificial intelligence, secure automation, digital wallets, and personalized experiences for every customer.",
      tags: "Automation"
    },
  ];


  /* -------------------------------  
      LeftContent Array
 -------------------------------*/

  const leftCard1 = [
    {

      "heading": "Prospective Customer Segmentation",
      "paragraph": "Digital banking platforms provide secure online transactions, instant fund transfers, account management, bill payments, and personalized financial services anytime, anywhere effortlessly."

    }
  ]

  const leftCard2 = [

    {

      "heading": "Smart Wealth & Investment Management",
      "paragraph": "Automated portfolio tracking and data-driven market insights empower users to grow their assets, manage risk, and achieve long-term financial goals with complete confidence."
    }
  ]

  const leftCard3 = [

    {
      "heading": "Advanced Fraud Protection System",
      "paragraph": "Real-time AI monitoring, biometric authentication, and end-to-end encryption ensure your account credentials and daily transactions stay fully protected against modern cyber threats."
    }
  ]
  return (
    <>
      <Presentation UserCards={UserCards} leftCard1={leftCard1}
      />
      <Outcome bankingCards={bankingCards} leftCard2={leftCard2}
      />
      <Result resultCards={resultCards} leftCard3={leftCard3}
      />

      <MarketSection />


    </>

  )
}

export default App







