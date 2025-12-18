import style from "./Information.module.css";

import { SiGooglegemini } from "react-icons/si";
import { useProvider } from "../../Provider/ProviderContext";
import { Header } from "../HeaderPart/Header";
import { Input } from "../InputPart/Input";
import ReactMarkdown from "react-markdown";

export function Information() {
  let { mode, recentPromt, showResult, loading, resultData } = useProvider();

  return (
    <div className={style.container}>
      <Header></Header>

      {/* Main Section */}
      <main className={style.main}>
        {!showResult ? (
          <h2
            className={`${style.h2Name} ${
              mode === "light" ? style.h2light : ""
            }`}
          >
            Hello, Uday 👋
          </h2>
        ) : (
          <div className={style.showAnswerContainer}>
            {/* User Question */}
            <div className={`${style.chatRow} ${style.userRow}`}>
              <div className={style.profilePic}>
                <img
                  src="https://i.pinimg.com/736x/bf/56/06/bf56061578649a2ebd77837abafd13d0.jpg"
                  alt="User"
                />
              </div>
              <div className={style.chatBubbleUser}>
                <p>{recentPromt}</p>
              </div>
            </div>

            {/* Gemini Answer */}
            <div className={`${style.chatRow} ${style.geminiRow}`}>
              <div className={style.profileGemini}>
                <SiGooglegemini className={style.geminiIcon} />
              </div>
              <div
                className={`${style.chatBubbleGemini} ${
                  mode === "light" ? style.lightchatBubbleGemini : ""
                }`}
              >
                <ReactMarkdown>{resultData}</ReactMarkdown>
              </div>
            </div>
          </div>
        )}

        <Input></Input>
      </main>
    </div>
  );
}
