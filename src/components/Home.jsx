import DotField from "./DotField";
import "./Home.css";
import TextPressure from "./TextPressure";
import ScrambledText from "./ScrambledText";

function Home() {
  return (
    <div className="Home overflow-hidden">
      <div
        style={{
          width: "100vw",
          height: "100vh",
          position: "relative",
          zIndex: "0",
        }}
      >
        <DotField
          dotRadius={1.5}
          dotSpacing={14}
          bulgeStrength={67}
          glowRadius={160}
          sparkle={false}
          waveAmplitude={0}
          cursorRadius={500}
          cursorForce={0.1}
          bulgeOnly
          gradientFrom="#A855F7"
          gradientTo="#B497CF"
          glowColor="#120F17"
        />
      </div>
      <div className="intro z-10">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Mukta:wght@800&display=swap');
          #root .Home .poster-name[lang="hi"] {
            font-family: 'Mukta', 'Noto Sans Devanagari', sans-serif !important;
            font-size: min(26vw, 340px);
            font-weight: 800;
            line-height: 0.88;
            white-space: nowrap;
          }
          @media (max-width: 768px) {
            #root .Home .poster-name[lang="hi"] {
              font-size: min(32vw, 154px);
              line-height: 1.24;
              transform: translateX(max(-18vw, -86px));
            }
          }
        `}</style>
        <div className="poster-name" lang="hi" aria-hidden="true">
          {/* Keep the vowel sign with its consonant in the vertical layout. */}
          <span>आ</span><span>सि</span><span>म</span>
        </div>
        <div className="img backImg"></div>
        <div className="text">
          <ScrambledText
            className="scrambled-text-demo"
            radius={40}
            duration={1.2}
            speed={0.5}
            scrambleChars=".:"
          >
            <p
              className="text-black font-medium text-2xl mt-4"
              style={{ maxWidth: "31ch", marginInline: "auto", textAlign: "center" }}
            >
              I build secure APIs with Node.js, PostgreSQL, and Redis.
            </p>
            {/* <h1 className=" text-black">I’m Aasim, a Full Stack Developer.</h1> */}
          </ScrambledText>
          <div style={{ position: "relative", height: "fit-content" }}>
            <TextPressure
              text="I’m Aasim, a Backend Developer."
              flex
              alpha={false}
              stroke={false}
              width
              weight
              italic
              textColor="#000000"
              strokeColor="#5227FF"
              minFontSize={24}
            />
          </div>
          <h1 className="main-line"></h1>
        </div>
      </div>
    </div>
  );
}

export default Home;
