import { Outlet } from "react-router-dom";
import { Footer, Header } from "@/components";

export function WebsiteLayout() {
  return (
    <>
      <Header />
      <main style={{ minHeight: "80vh" }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
