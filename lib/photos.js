// Free-licence photos from Wikimedia Commons (credits page lists them)
const p = (file, by, fallback, alt) => ({
  file, by, alt, fallback,
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file) + "?width=960",
  page: "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(file.replace(/ /g, "_")),
});
export const PHOTOS = {
  hero: p("SG Highway Skyline.jpg", "Kushagra140", "/city.svg", "Buildings along SG Highway, Ahmedabad"),
  street: p("Gandhi Road in Walled city of Ahmedabad.jpg", "Fatemeh M. Saradj", "/city.svg", "Busy street in old Ahmedabad"),
  avenue: p("Ashram Road, Ahmedabad, Gujarat, India (2015).jpg", "Pranav911", "/city.svg", "Ashram Road, Ahmedabad"),
  road: p("Potholes on road.jpg", "Wikimedia Commons contributor", "/road.svg", "Road with potholes"),
  light: p("Bangalore street at night.jpg", "Subhashish Panigrahi", "/light.svg", "City street at night"),
  garbage: p("Garbage dumping ground 1.jpg", "Ne0Freedom", "/garbage.svg", "Heap of garbage"),
  water: p("Water dripping out of an urban water supply pipeline in India 20120311.jpg", "Wikimedia Commons contributor", "/water.svg", "Leaking water supply pipe"),
  park: p("Trees in a Mysore city park.jpg", "Christopher J. Fynn", "/park.svg", "Trees in a city park"),
  other: p("Broken Roads in India's Capital New Delhi.jpg", "Wikimedia Commons contributor", "/other.svg", "Damaged road"),
};
