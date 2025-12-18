import Header from "./Components/Header";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "./Components/Footer";
import Sidebar from "./Components/Sidebar";

function App() {
  return (
    <>
      <div className="container">
        <Sidebar></Sidebar>
        <div className="mainContent">
          <Header></Header>
          <Footer></Footer>
        </div>
      </div>
    </>
  );
}

export default App;
