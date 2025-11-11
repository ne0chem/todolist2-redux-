import React from "react";
//позволит отображать разную страницу в зависимости от url
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="container">
      <header></header>
      <main>
        <Outlet />
      </main>
      <footer></footer>
    </div>
  );
}
