import { lazy, Suspense, type ReactNode } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";

const Agents = lazy(() => import("./pages/Product").then((m) => ({ default: m.Agents })));
const Builder = lazy(() => import("./pages/Product").then((m) => ({ default: m.Builder })));
const Integrations = lazy(() => import("./pages/Product").then((m) => ({ default: m.Integrations })));
const Changelog = lazy(() => import("./pages/Product").then((m) => ({ default: m.Changelog })));
const WhyNexra = lazy(() => import("./pages/WhyNexra"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const Customers = lazy(() => import("./pages/Company").then((m) => ({ default: m.Customers })));
const About = lazy(() => import("./pages/Company").then((m) => ({ default: m.About })));
const Careers = lazy(() => import("./pages/Company").then((m) => ({ default: m.Careers })));
const Press = lazy(() => import("./pages/Company").then((m) => ({ default: m.Press })));
const Docs = lazy(() => import("./pages/Resources").then((m) => ({ default: m.Docs })));
const Templates = lazy(() => import("./pages/Resources").then((m) => ({ default: m.Templates })));
const Blog = lazy(() => import("./pages/Resources").then((m) => ({ default: m.Blog })));
const Article = lazy(() => import("./pages/Resources").then((m) => ({ default: m.Article })));
const Status = lazy(() => import("./pages/Resources").then((m) => ({ default: m.Status })));
const SecurityPage = lazy(() => import("./pages/Legal").then((m) => ({ default: m.SecurityPage })));
const Legal = lazy(() => import("./pages/Legal").then((m) => ({ default: m.Legal })));
const NotFound = lazy(() => import("./pages/Legal").then((m) => ({ default: m.NotFound })));
const Demo = lazy(() => import("./pages/Forms").then((m) => ({ default: m.Demo })));
const Contact = lazy(() => import("./pages/Forms").then((m) => ({ default: m.Contact })));
const Signup = lazy(() => import("./pages/Auth").then((m) => ({ default: m.Signup })));
const Login = lazy(() => import("./pages/Auth").then((m) => ({ default: m.Login })));

const page = (el: ReactNode) => <Suspense fallback={<div className="min-h-screen bg-white" />}>{el}</Suspense>;

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/agents", element: page(<Agents />) },
      { path: "/builder", element: page(<Builder />) },
      { path: "/integrations", element: page(<Integrations />) },
      { path: "/changelog", element: page(<Changelog />) },
      { path: "/why-nexra", element: page(<WhyNexra />) },
      { path: "/pricing", element: page(<PricingPage />) },
      { path: "/customers", element: page(<Customers />) },
      { path: "/about", element: page(<About />) },
      { path: "/careers", element: page(<Careers />) },
      { path: "/press", element: page(<Press />) },
      { path: "/docs", element: page(<Docs />) },
      { path: "/templates", element: page(<Templates />) },
      { path: "/blog", element: page(<Blog />) },
      { path: "/blog/:slug", element: page(<Article />) },
      { path: "/status", element: page(<Status />) },
      { path: "/security", element: page(<SecurityPage />) },
      { path: "/legal/:doc", element: page(<Legal />) },
      { path: "/demo", element: page(<Demo />) },
      { path: "/contact", element: page(<Contact />) },
      { path: "/signup", element: page(<Signup />) },
      { path: "/login", element: page(<Login />) },
      { path: "*", element: page(<NotFound />) },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
