import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollToTop from "@/components/ScrollToTop";
import AboutPage from "./pages/AboutPage.tsx";
import ImpactPage from "./pages/ImpactPage.tsx";
import Index from "./pages/Index.tsx";
import Resume from "./pages/Resume.tsx";
import CommunityPage from "./pages/CommunityPage.tsx";
import LifeDetailPage from "./pages/LifeDetailPage.tsx";
import DiaryPage from "./pages/DiaryPage.tsx";
import WallOfLovePage from "./pages/WallOfLovePage.tsx";
import PodcastsPage from "./pages/PodcastsPage.tsx";
import ContentPage from "./pages/ContentPage.tsx";
import ProjectsPage from "./pages/ProjectsPage.tsx";

import EventsListPage from "./pages/EventsListPage.tsx";
import EventDetailPage from "./pages/EventDetailPage.tsx";
import ConnectPage from "./pages/ConnectPage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/impact" element={<ImpactPage />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/diary" element={<DiaryPage />} />
            <Route path="/diary/:slug" element={<LifeDetailPage />} />
            <Route path="/wall-of-love" element={<WallOfLovePage />} />
            <Route path="/podcasts" element={<PodcastsPage />} />
            <Route path="/content" element={<ContentPage />} />
            <Route path="/projects" element={<ProjectsPage />} />

            <Route path="/events-attended" element={<EventsListPage kind="attended" />} />
            <Route path="/events-organised" element={<EventsListPage kind="organised" />} />
            <Route path="/events-speaking" element={<EventsListPage kind="speaker" />} />
            <Route path="/events/:kind/:slug" element={<EventDetailPage />} />
            <Route path="/connect" element={<ConnectPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
