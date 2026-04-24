import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/Layout";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <Layout>
      <div className="section-container flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md">
          <div className="text-7xl font-heading font-bold text-primary mb-4">404</div>
          <h1 className="text-3xl font-heading font-bold text-foreground mb-4">
            Page Not Found
          </h1>
          <p className="text-lg text-foreground/70 mb-8">
            Sorry, the page you're looking for doesn't exist. This page might be coming soon!
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </a>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
