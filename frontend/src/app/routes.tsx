import { createBrowserRouter, Link } from "react-router";

async function loadPortfolio() {
  const { default: Portfolio } = await import("../Portfolio");
  return { Component: Portfolio };
}

function PageLoading() {
  return <div className="route-loading" role="status"><span className="loading-ring" /><span>Loading Amir’s portfolio…</span></div>;
}

function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">404 / OUTSIDE THE FRAME</span>
      <h1>This scene isn’t here.</h1>
      <p>Let’s get you back to the story.</p>
      <Link className="button button-lime" to="/">
        Back to the portfolio
      </Link>
    </main>
  );
}

export const router = createBrowserRouter([
  { path: "/", lazy: loadPortfolio, HydrateFallback: PageLoading },
  { path: "/contact", lazy: loadPortfolio, HydrateFallback: PageLoading },
  { path: "*", Component: NotFound },
]);
