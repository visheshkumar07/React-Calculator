import Display from "./components/display";
import ButtonsContainer from "./components/ButtonsContainer";
import styles from "./App.module.css";
import { useState } from "react";


function App() {

  const [claVal, setCalVal] = useState("");

  const onButtonClick = (buttonText) => {
    if(buttonText === 'C'){
      setCalVal("");
    }else if (buttonText === '='){
      const result = eval(claVal);
      setCalVal(result);
    } else {
      const newDisplayValue = claVal + buttonText;
      setCalVal(newDisplayValue);
    }
  }

  return (
    <div className={styles.calculator}>
      <Display displayValue={claVal} />
      <ButtonsContainer onButtonClick={onButtonClick} />
    </div>
  );
}

export default App;
