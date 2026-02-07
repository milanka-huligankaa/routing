import Home from "./pages/home";
import About from "./pages/about";
import Posts from "./pages/posts";
import LogIn from "./components/registration";
import { Route, Routes } from "react-router";
import MainLayOut from "./components/LayOut";
import PrivateRoute from "./components/private-route";

function App() {
  return (
    <MainLayOut>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/login" element={<LogIn />}></Route>
        <Route element={<PrivateRoute />}>
          <Route path="/posts" element={<Posts />} />
        </Route>
      </Routes>
    </MainLayOut>
  );
}

export default App;
