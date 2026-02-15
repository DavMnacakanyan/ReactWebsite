import "./SecondSection.css";
import "../../../App/App.css";

import heart from "./FirstSectionImages/heart.png";

export function SecondSection() {
  return (
    <section className="sectionOne">
      <div className="firstSection">
        <h3>
          Create user interfaces <span>from components</span>
        </h3>

        <p className="h3p">
          React lets you build user interfaces out of individual pieces called
          components. Create your own React components like{" "}
          <span>Thumbnail</span>, <span>LikeButton</span>, and{" "}
          <span>Video</span>. Then combine them into entire screens, pages, and
          apps.
        </p>
      </div>

      <div className="container">
        <div className="firstSectionGlobalDiv">
          <div className="firstDivForGlobal">
            <p>Video.js</p>
            <pre className="code-block">
              <code>
                <div className="code-line">
                  <span className="kw">function</span>{" "}
                  <span className="cmp">Video</span>({"{ "}
                  <span className="var">video</span>
                  {" }"}) {"{"}
                </div>

                <div className="code-line">
                  {"  "}
                  <span className="kw">return</span> (
                </div>

                <div className="code-line">
                  {"    "}
                  <span className="tag">&lt;div&gt;</span>
                </div>

                <div className="code-line">
                  {"      "}&lt;<span className="cmp">Thumbnail</span> video=
                  {"{"}
                  <span className="var">video</span>
                  {"}"}
                  {" /"}&gt;
                </div>

                <div className="code-line">
                  {"      "}
                  <span className="tag">&lt;a</span>{" "}
                  <span className="attr">href</span>={"{"}
                  <span className="var">video</span>.url{"}"}
                  <span className="tag">&gt;</span>
                </div>

                <div className="code-line">
                  {"        "}
                  <span className="tag">&lt;h3&gt;</span>
                  {"{"}
                  <span className="var">video</span>.title{"}"}
                  <span className="tag">&lt;/h3&gt;</span>
                </div>

                <div className="code-line">
                  {"        "}
                  <span className="tag">&lt;p&gt;</span>
                  {"{"}
                  <span className="var">video</span>.description{"}"}
                  <span className="tag">&lt;/p&gt;</span>
                </div>

                <div className="code-line">
                  {"      "}
                  <span className="tag">&lt;/a&gt;</span>
                </div>

                <div className="code-line">
                  {"      "}&lt;<span className="cmp">LikeButton</span> video=
                  {"{"}
                  <span className="var">video</span>
                  {"}"}
                  {" /"}&gt;
                </div>

                <div className="code-line">
                  {"    "}
                  <span className="tag">&lt;/div&gt;</span>
                </div>

                <div className="code-line">{"  "});</div>

                <div className="code-line">{"}"}</div>
              </code>
            </pre>
          </div>
          <div className="secondDivForGlobal">
            <div className="secondDivOne">
              <div className="secondDivOneFirstChild">
                <div className="secondDivBox">
                  <div className="videoBox">
                    <svg
                      class="drop-shadow-xl"
                      width="36"
                      height="36"
                      viewBox="0 0 72 72"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M36 69C54.2254 69 69 54.2254 69 36C69 17.7746 54.2254 3 36 3C17.7746 3 3 17.7746 3 36C3 54.2254 17.7746 69 36 69ZM52.1716 38.6337L28.4366 51.5801C26.4374 52.6705 24 51.2235 24 48.9464V23.0536C24 20.7764 26.4374 19.3295 28.4366 20.4199L52.1716 33.3663C54.2562 34.5034 54.2562 37.4966 52.1716 38.6337Z"
                        fill="currentColor"
                      ></path>
                    </svg>
                  </div>
                  <div className="divtexts">
                    <p>My Video</p>
                    <p>Video description</p>
                  </div>
                </div>
              </div>
              <a href="#">
                <img width={25} height={25} src={heart} alt="" />
              </a>
            </div>
          </div>
        </div>
        <div className="firstSectionLastText">
          <h3>
            Whether you work on your own or with thousands of other developers,
            using React feels the same. It is designed to let you seamlessly
            combine components written by independent people, teams, and
            organizations.
          </h3>
        </div>
      </div>
    </section>
  );
}
