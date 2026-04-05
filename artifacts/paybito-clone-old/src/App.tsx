import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CoinTicker from "@/components/CoinTicker";
import HomePage from "@/pages/HomePage";
import MarketsPage from "@/pages/MarketsPage";
import ExchangePage from "@/pages/ExchangePage";
import WhiteLabelPage from "@/pages/WhiteLabelPage";
import WhiteLabelExchangePage from "@/pages/WhiteLabelExchangePage";
import CryptoPaymentPage from "@/pages/CryptoPaymentPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import ViewExchangePage from "@/pages/ViewExchangePage";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/markets" component={MarketsPage} />
      <Route path="/exchange" component={ExchangePage} />
      <Route path="/white-label" component={WhiteLabelPage} />
      <Route path="/white-label-cryptocurrency-exchange" component={WhiteLabelExchangePage} />
      <Route path="/crypto-payment-gateway" component={CryptoPaymentPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/contact-us" component={ContactPage} />
      <Route path="/view-exchange" component={ViewExchangePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <CoinTicker />
      <main className="flex-1">
        <Router />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Layout />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
