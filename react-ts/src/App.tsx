import { Route, Routes } from "react-router";
import Greeting from "./components/Greeting";
import AddName from "./components/AddName";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element = {<AddName/>}/>
        <Route
          path="/greeting"
          element={
            <Greeting
              course="React with TypeScript"
              year={new Date().getFullYear()}
            />
          }
        />
      
      </Routes>
    </>
  );
};

export default App;
