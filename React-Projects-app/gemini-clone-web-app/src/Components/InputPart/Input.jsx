import { useProvider } from "../../Provider/ProviderContext";
import style from "../Main/Information.module.css";
import { FaPlus } from "react-icons/fa6";
import { FaMicrophone } from "react-icons/fa";
import { IoSendSharp } from "react-icons/io5";

export function Input() {
  let { mode, inputRef, onSent } = useProvider();
  return (
    <>
      {/* Input Area */}
      <div className={style.inputBox}>
        <textarea
          ref={inputRef}
          placeholder="Ask Gemini..."
          className={`${style.textarea} ${
            mode === "light" ? style.lightarea : ""
          }`}
        ></textarea>
        <div className={style.extra}>
          <span id={style.plus}>
            <FaPlus />
          </span>
          <span>
            <FaMicrophone />
          </span>
          <span onClick={() => onSent()}>
            <IoSendSharp />
          </span>
        </div>
      </div>
    </>
  );
}
