import React from 'react';
import SectionHeading from '@/ui/SectionHeading';
import Accordion from '@/ui/Accordion';

export default function FAQ() {
  const faqItems = [
    {
      question: "Does Sygnal need my private keys?",
      answer: "No. Sygnal only requires public wallet addresses. We never request private keys, seed phrases, or wallet connection permissions. Our architecture is read-only by design."
    },
    {
      question: "What blockchains are supported?",
      answer: "Ethereum, Bitcoin, Polygon, and Solana. Each chain is monitored independently with chain-specific transaction parsing and token detection."
    },
    {
      question: "How quickly are alerts delivered?",
      answer: "Alerts are processed within seconds of on-chain confirmation and delivered immediately via email. Pro tier monitors at 1-minute intervals; Free tier at 15-minute intervals."
    },
    {
      question: "Can Sygnal move or access my funds?",
      answer: "No. Sygnal is a monitoring service, not a wallet or exchange. We observe public blockchain data through standard RPC endpoints. We cannot initiate, sign, or broadcast transactions."
    },
    {
      question: "What notification channels are available?",
      answer: "Email notifications are available now. Telegram, push notifications, SMS, and mobile apps are coming soon."
    },
    {
      question: "Is there a limit on alert conditions?",
      answer: "Free accounts support up to 5 alert conditions. Pro accounts have unlimited alert conditions across all monitored wallets."
    },
    {
      question: "What happens if the monitoring service goes down?",
      answer: "Our infrastructure uses distributed monitoring nodes with automatic failover. Missed checks are retried immediately upon recovery. We maintain a public status page for real-time system health."
    }
  ];

  return (
    <section id="faq" className="relative flex flex-col items-center justify-center px-6 py-24">
      <SectionHeading 
        label="FAQ"
        title="Common questions"
        align="center"
        className="mb-16"
      />
      
      <div className="w-full max-w-3xl">
        <Accordion items={faqItems} numbering={true} />
      </div>
    </section>
  );
}
