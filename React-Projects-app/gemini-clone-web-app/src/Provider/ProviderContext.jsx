import { createContext, useContext, useEffect, useRef, useState } from "react";
import main from "../Components/GeminiApiKey/gemini";

let ProviderContext = createContext();

export function ProvideAll({ children }) {
  let inputRef = useRef(null);
  // const [input, setInput] = useState("");
  const [recentPromt, setRecentPromt] = useState("");
  const [prevPromts, setPrevPromts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  useEffect(() => {
    // inputRef.current?.focus(); other option
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const typeWriterEffect = async (text) => {
    const words = text.split(" ");
    let index = 0;

    const interval = setInterval(() => {
      setResultData((prev) => prev + " " + words[index]);
      index++;

      if (index >= words.length) {  
        clearInterval(interval);
      }
    }, 50); // ← speed (50ms per word)
  };

  const onSent = async (promt) => {
    const prompt = inputRef.current.value.trim();

    setResultData("");
    setLoading(true);
    setShowResult(true);
    setRecentPromt(prompt);
    setPrevPromts((prev) => [...prev, prompt]);
    let response = await main(prompt);
    typeWriterEffect(response);
    inputRef.current.value = "";
    setLoading(false);
    
  };

  const [open, setOpen] = useState(true);
  const handleChange = () => setOpen((prev) => !prev);

  const [mode, setMode] = useState("dark");
  const handleModeChange = () => {
    setMode((prevMode) => (prevMode === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    document.body.classList.remove("light-mode", "dark-mode");
    document.body.classList.add(`${mode}-mode`);
  }, [mode]);

  return (
    <ProviderContext.Provider
      value={{
        open,
        setOpen,
        handleChange,
        mode,
        handleModeChange,
        inputRef,
        recentPromt,
        setRecentPromt,
        prevPromts,
        setPrevPromts,
        showResult,
        setShowResult,
        loading,
        setLoading,
        resultData,
        setResultData,
        onSent,
      }}
    >
      {children}
    </ProviderContext.Provider>
  );
}
//useContext(ProviderContext) but it's for small files

export function useProvider() {
  return useContext(ProviderContext);
}
