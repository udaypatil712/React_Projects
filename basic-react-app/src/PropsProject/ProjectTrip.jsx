import "./ProjectTrip1.css";

function ProjectTrip({
  img,
  date,
  title,
  desc,
  reads,
  views,
  comments,
  bgcolor,
  bgcolorFooter,
}) {
  return (
    <div id="main" style={{ backgroundColor: bgcolor }}>
      <div className="header">
        <img src={img}></img>
      </div>
      <div className="middle">
        <p>{date}</p>
        <h2>{title}</h2>
        <p id="p1">{desc}</p>
      </div>

      <div className="footer" style={{ backgroundColor: bgcolorFooter }}>
        <div className="content1">
          <p>{reads}</p>
          <p>Reads</p>
        </div>
        <div className="content1">
          <p>{views}</p>
          <p>Views</p>
        </div>
        <div className="content1">
          <p>{comments}</p>
          <p>Comments</p>
        </div>
      </div>
    </div>
  );
}

export default ProjectTrip;
