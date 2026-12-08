import { brandData } from "@/lib/brand";
import { getBrand } from "@/lib/brand-server";
import { faq } from "@/lib/site-content";

export async function FaqList() {
  const brand = await getBrand();
  return (
    <div className="faq">
      {brandData(faq, brand).map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <div>{answer}</div>
        </details>
      ))}
    </div>
  );
}
