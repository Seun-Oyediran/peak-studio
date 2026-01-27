import React from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import { Scene } from "./scene";
import { ScrollContent } from "./scroll-content";
import { Loader } from "./loader";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Loader />
      <Scene />
      <ScrollContent />
      <main className="flex-1 flex">{children}</main>
      <Footer />
    </div>
  );
}
