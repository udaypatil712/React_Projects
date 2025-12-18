 import Calculator1 from "./Calculator1";
 
 function Calculator2(){
    let values =["1","2","3","4","5","6","7","8","9","+","-","*","/","C","="];
    return <div>
        <Calculator1 values ={values}></Calculator1>
    </div>
 }

 export default Calculator2;