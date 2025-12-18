import { Content } from "./Components/Content";
import { Header } from "./Components/Header";
import { ShowCard } from "./Components/ShowCard";
import { Sidebar } from "./Components/Sidebar";

function App() {
  return (
    <>
      <Header></Header>
      <div className="Container">
        <Sidebar></Sidebar>
        <Content></Content>
        <ShowCard></ShowCard>
      </div>
    
    </>
  );
}

export default App;
