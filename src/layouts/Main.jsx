import { Outlet, useLoaderData } from "react-router-dom";
import Nav from "../components/Nav";
import wave from "../assets/wave.svg";
import { fetchData } from "../helpers";

export function mainLoader() {
  const userName = fetchData("userName");
  return { userName };
}

const Main = () => {
  const { userName } = useLoaderData();

  return (
    <div className="layout">
      <Nav userName={userName} />
      <main>
        <Outlet />
      </main>
      <img src={wave} alt="" className="wave-decoration" />
    </div>
  );
};

export default Main;
