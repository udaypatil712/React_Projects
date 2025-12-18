import Count from "./Count";
import UserCard from "./UserCard";
 
function App(){
  return <div id="main">
    
    <UserCard name="Uday" desc="pachora" no="18" style={{"background-color":"blue"}}></UserCard>
    <UserCard name="Gauri" desc="Shipur"  no="15"></UserCard>
    <UserCard name="Dipashri" desc="Shipur" no="26"></UserCard>
    <UserCard name="Patil" desc="Mumbai" no="07"></UserCard>
  </div>
}

export default App;