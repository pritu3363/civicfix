import Banner from "@/components/Banner";

export const metadata = { title: "Questions — CivicFix" };

const QA = [
  ["Does it cost anything?", "No. Browsing and posting are free."],
  ["Will the municipality receive my entry?", "Not automatically. This version is not connected to any government system."],
  ["Who can see what I post?", "In this demo, entries stay inside your own browser. A shared database is needed to make them public."],
  ["Can I remove a mistake?", "Yes. Open your own entry and press Delete."],
  ["What should I upload?", "A sharp picture of the damage itself, without people's faces."],
  ["Which areas are covered?", "Any place you can mark on the map."],
];

export default function FAQ() {
  return (
    <>
      <Banner photo="park" title="Common questions" text="Short answers before you begin." />
      <div className="panel">
        {QA.map(([q, a]) => (
          <details className="glass" key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </>
  );
}