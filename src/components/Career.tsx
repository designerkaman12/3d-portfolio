import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Sr. Graphic Designer & Video Editor</h4>
                <h5>ManMachineWorks</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Leading creative design and visual storytelling for 6+ brands
              under the ManMachine Group. Designing Instagram/Facebook posts,
              reels, motion graphics, YouTube thumbnails, banners, and animated
              story videos. Producing cinematic video edits for promotional
              reels, events, exhibitions, and product showcases.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Graphic Designer & Video Editor</h4>
                <h5>WhiteBunnie</h5>
              </div>
              <h3>2022–24</h3>
            </div>
            <p>
              Designed digital creatives including banners, product visuals,
              infographics, and promotional carousels for web and social media.
              Produced short-form videos, reels, and product explainers
              optimized for Instagram, YouTube, and LinkedIn.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Graphic Designer</h4>
                <h5>Continuum Content Solutions</h5>
              </div>
              <h3>2020–22</h3>
            </div>
            <p>
              Edited and retouched magazine pages, editorial images, and
              publication content. Developed custom Photoshop actions to
              streamline production workflow. Delivered consistent output in a
              high-volume, deadline-driven environment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
