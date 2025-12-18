import { useState } from "react";
import styles from "./Calculator.module.css";

function Calculator1({ values }) {
  let [calVal, setCalval] = useState("");
  let clickVal = (val) => {
    setCalval((prev) => prev + val); // [calval is only one value , setCalVal is function]
     if(val === "="){
        const ans = eval(calVal);
        setCalval(ans);
     }else if(val === "C"){
        setCalval("");
     }
     else{
      let newDisplayValue = calVal + val;
      setCalval(newDisplayValue);
     }
  };

  return (
    <div className={styles.mainContainer}>
      <div className={styles.display}>
        <input id={styles.input} type="text" value={calVal} readOnly />
      </div>
      <div className={styles.buttons}>
        {values.map((val, ind) => (
          <button key={ind} onClick={() => clickVal(val)}>
            {val}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Calculator1;
