import Photo from "./Photo";
export default function Banner({ photo, title, text }) {
  return (
    <section className="banner">
      <Photo name={photo} eager />
      <div><h1>{title}</h1><p>{text}</p></div>
    </section>
  );
}
