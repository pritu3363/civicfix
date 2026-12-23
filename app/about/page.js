import Banner from "@/components/Banner";
export const metadata = { title: "About — CivicFix" };
export default function About() {
  return (
    <>
      <Banner photo="street" title="Who we are" text="A small independent project about shared public spaces." />
      <div className="glass panel prose">
        <h2>The idea</h2>
        <p>Complaints often vanish inside phone calls and chat groups. CivicFix keeps them on an open board, so the people affected can see what has already been said.</p>
        <h2>Our aim</h2>
        <p>Make it easy for any resident, young or old, to describe trouble outside their door and to keep an eye on it.</p>
        <h2>What we value</h2>
        <ul><li>Honesty: post only what you have really seen.</li><li>Respect: describe places and problems, never blame private individuals.</li><li>Openness: every entry shows its current stage.</li></ul>
        <h2>Please note</h2>
        <p>We are not a municipal body. Submitting here does not file an official complaint, so also contact your local corporation.</p>
      </div>
    </>
  );
}
