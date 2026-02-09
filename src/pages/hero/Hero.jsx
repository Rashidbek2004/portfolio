const Hero = ({ modal, setModal }) => {
  return (
    <div className="hero">
      <div className="container">
        <div className="heroInfo">
          <h1>
            Salom! Mening ismim <span>Rashidbek.</span>
          </h1>
          <p id="typingText">
            Men Front-End Developerman. Zamonaviy, interaktiv va qulay
            web-interfeyslar yarataman.
          </p>
          <div className="heroBtn">
            {modal && (
              <div className="modal">
                <div
                  className="modal-exit-btn"
                  onClick={() => {
                    setModal(false);
                  }}
                >
                  <button>X</button>
                </div>
                <div className="card">
                  <div className="box">
                    <div className="modal-Img">
                      <img src="/imgs/photo_2026-02-08_23-49-18.jpg" alt="" />
                    </div>
                    <h4>Exculisive shop</h4>
                  </div>{" "}
                </div>
              </div>
            )}

            <button
              data-text="Loyihalarimni ko'rish uchun bosing ⇩  "
              onClick={() => {
                setModal(true);
              }}
            >
              Loyihalarim
            </button>
            <button data-text="resume uchun bosing ⇩  ">CV</button>
          </div>
        </div>
        <div className="heroImg">
          <img src="/imgs/portfolioImg.png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
