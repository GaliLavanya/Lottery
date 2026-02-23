import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "@/components/MainLayout";
import Index from "./pages/Index";
import GamesPage from "./pages/GamesPage";
import ResultsPage from "./pages/ResultsPage";
import LevelsPage from "./pages/LevelsPage";
import WalletPage from "./pages/WalletPage";
import HowToPlayPage from "./pages/HowToPlayPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/games" element={<GamesPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/levels" element={<LevelsPage />} />
            <Route path="/wallet" element={<WalletPage />} />
            <Route path="/how-to-play" element={<HowToPlayPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
