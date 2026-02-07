function Card({ title, description }) {
  return (
    <div className="row">
      <div className="col s12 m7">
        <div className="card">
          <div className="card-image">
            <img
              src="https://materializecss.com/images/sample-1.jpg"
              alt="Sample"
            />
            <span className="card-title">{title}</span>
          </div>
          <div className="card-content">
            <p>{description}</p>
          </div>
          <div className="card-action">
            <a href="#">This is a link</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
