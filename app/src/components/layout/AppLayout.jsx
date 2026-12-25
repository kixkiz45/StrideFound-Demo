import { Outlet } from "react-router-dom";
import Header from "./Header";

export default function AppLayout() {
  return (
    <>
      <Header />
      <div className="sandbox">Interactive demo · Use fictional data only. Changes stay in this tab. <button onClick={()=>{sessionStorage.removeItem("stridefound.demo.v1"); window.location.reload()}}>Reset demo</button></div>
      <main className="page">
        <Outlet />
      </main>
    </>
  );
}
