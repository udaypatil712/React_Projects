import "./index.css";
import { Sidebar } from "./Components/Sidebar/Sidebar";
import { Information } from "./Components/Main/Information";
import {useProvider} from "./Provider/ProviderContext";
function App() {

    const { open, handleChange } = useProvider(); // ✅ get context values


  return (
    <>
      {/* ✅ Apply both classes dynamically */}
      <div className={`sideContainer ${!open ? "collapsed" : ""}`}>
        <Sidebar open={open} handleChange={handleChange} />
      </div>

      {/* ✅ Adjust main container when sid ebar collapses */}
      <div className={`maincontainer ${!open ? "expanded" : ""}`}>
        <Information />
      </div>
    </>
  );
}

export default App;
