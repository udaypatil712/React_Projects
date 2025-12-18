import ProjectTrip from "./ProjectTrip";
import "./ProjectTrip1.css";
import Img1 from "../assets/download.jpg";


function ProjectTrip2() {
  // Generate a random hex color
  function colorRandom() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  function genratedUniqueColor(n) {
    let colors = new Set();
    while (colors.size < n) {
      colors.add(colorRandom());
    }
    return Array.from(colors);
  }

  let bgcolor = genratedUniqueColor(3);
  let bgcolorFooter = genratedUniqueColor(3);

  // Posts data array
  const posts = [
    {
      img: Img1,
      date: `${Math.round(Math.random() * 10)} Days ago`,
      title: "Post One",
      description: "This is the first post about Netflix project.",
      reads: `${Math.round(Math.random() * 100)}`,
      views: `${Math.round(Math.random() * 10000)}`,
      comments: `${Math.round(Math.random() * 1000)}`,
      bgColor: bgcolor[0],
      bgColorFooter: bgcolorFooter[0],
    },
    {
      img: Img1,
      date: `${Math.round(Math.random() * 10)} Days ago`,
      title: "Post Two",
      description: "This is the second post, with more details.",
      reads: `${Math.round(Math.random() * 100)}`,
      views: `${Math.round(Math.random() * 10000)}`,
      comments: `${Math.round(Math.random() * 1000)}`,
      bgColor: bgcolor[1],
      bgColorFooter: bgcolorFooter[1],
    },
    {
      img: Img1,
      date: `${Math.round(Math.random() * 10)} Days ago`,
      title: "Post Three",
      description: "This is the third post, about another topic.",
      reads: `${Math.round(Math.random() * 10)}`,
      views: `${Math.round(Math.random() * 10000)}`,
      comments: `${Math.round(Math.random() * 1000)}`,
      bgColor: bgcolor[2],
      bgColorFooter: bgcolorFooter[2],
    },
  ];

  return (
    <div id="appContainer">
      {posts.map((val, ind) => (
        <ProjectTrip
          key={ind}
          img={val.img}
          date={val.date}
          title={val.title}
          description={val.description}
          reads={val.reads}
          views={val.views}
          comments={val.comments}
          bgcolor={val.bgColor}
          bgcolorFooter={val.bgColorFooter}
        ></ProjectTrip>
      ))}
    </div>
  );
}
export default ProjectTrip2;
