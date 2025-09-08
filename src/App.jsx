import { Fragment } from "react";
import HeadingHero from "./utils/HeadingHero";
import GridLine from "./utils/GridLine";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <Fragment>
      <div className="min-h-screen bg-[#202020]">
        <Navbar />
      </div>
    </Fragment>
  );
};
export default App;
