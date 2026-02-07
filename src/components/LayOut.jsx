import Footer from "./footer";
import NavHome from "./navigation";

function MainLayOut({ children }) {
  return (
    <div>
      <NavHome />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
export default MainLayOut;
