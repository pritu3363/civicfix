import Banner from "@/components/Banner";
export const metadata = { title: "Safety — CivicFix" };
export default function Safety() {
  return (
    <>
      <Banner photo="light" title="Stay safe first" text="Some dangers cannot wait for an online form." />
      <div className="glass panel prose">
        <h2>Urgent danger</h2>
        <p>For fire, injury, fallen live wires or any threat to life in India, call <a href="tel:112"><b>112</b></a> at once.</p>
        <h2>While collecting evidence</h2>
        <ul><li>Stand on the footpath, away from moving traffic.</li><li>Never touch exposed cables or enter flooded pits.</li><li>Do not photograph while riding or driving.</li></ul>
      </div>
    </>
  );
}
