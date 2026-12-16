import { Container } from "@/components/Container";

const items = [
  {
    title: "Authenticity noted",
    text: "Every piece clearly sourced",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3 4.5 6.5v5.2c0 4.6 3.2 8.8 7.5 9.8 4.3-1 7.5-5.2 7.5-9.8V6.5L12 3Z"
          stroke="#5F1B6F"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="m8.8 12 2.1 2.1 4.3-4.3"
          stroke="#5F1B6F"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Delivery or pickup",
    text: "Choose at checkout",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M3 7h11v10H3V7Zm11 3h4.2L21 13.2V17h-7v-7Z"
          stroke="#5F1B6F"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="7" cy="18.5" r="1.5" stroke="#5F1B6F" strokeWidth="1.5" />
        <circle cx="17" cy="18.5" r="1.5" stroke="#5F1B6F" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Secure payment",
    text: "Pay locally with Paystack",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="#5F1B6F" strokeWidth="1.5" />
        <path d="M3 10h18" stroke="#5F1B6F" strokeWidth="1.5" />
        <path d="M7 15h4" stroke="#5F1B6F" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Human help",
    text: "Speak to us directly",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M5 18.5V8.8A3.8 3.8 0 0 1 8.8 5h6.4A3.8 3.8 0 0 1 19 8.8v4.4A3.8 3.8 0 0 1 15.2 17H9l-4 2.5Z"
          stroke="#5F1B6F"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function Trust() {
  return (
    <section className="w-full border-y border-stroke bg-white py-10">
      <Container className="grid grid-cols-1 gap-0 py-7 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <div
            key={item.title}
            className={`flex items-start gap-3.5 px-5 py-4 lg:py-0 ${
              i < items.length - 1 ? "border-b border-stroke sm:border-b-0 lg:border-r" : ""
            } ${i % 2 === 0 ? "sm:border-r lg:border-r" : ""} ${i === 0 ? "lg:pl-0" : ""} ${
              i === items.length - 1 ? "lg:pr-0 lg:border-r-0" : ""
            }`}
          >
            <span className="mt-0.5 inline-flex shrink-0">{item.icon}</span>
            <div>
              <strong className="block text-sm leading-[18px] text-ink">
                {item.title}
              </strong>
              <span className="text-[13px] leading-[17px] text-muted">
                {item.text}
              </span>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
