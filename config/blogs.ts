export interface Blog {
    slug: string
    title: string
    description: string
    date: string
    cover?: string
    category: string
    author?: string
  }


  export const blogs: Blog[] = [
    {
      slug: "https://gauravsonii.medium.com/how-to-become-a-blockchain-developer-a-complete-roadmap-9d00ea94a357",
     category: "Web3",
     title: "How to become a blockchain developer : A complete multiple chain roadmap",
     description: "A practical guide to mastering blockchain — from Solidity to Rust, Ethereum to Solana. Learn to build real-world dApps and navigate the multichain future with clarity and confidence.",
     date: "05-Apr-2025",
     author: "Gaurav Soni"
     },
    {
     slug: "https://gauravsonii.medium.com/mastering-forex-and-crypto-a-traders-quick-guide-47bc9b53d8f2",
    category: "Market insites",
    title: "Deep understanding the Forex & Crypto : A beginner's Quick guide",
    description: "A concise roadmap to decode Forex and Crypto trading — covering strategy, psychology, and market structure for smarter, data-driven decisions.",
    date: "05-Oct-2024",
    author: "Gaurav Soni"
    },
  ];
