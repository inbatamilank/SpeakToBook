import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout";

// Pages
import Home from "@/pages/home";
import DoctorForm from "@/pages/doctor";
import RailwayForm from "@/pages/railway";
import FlightForm from "@/pages/flight";
import HotelForm from "@/pages/hotel";
import RestaurantForm from "@/pages/restaurant";
import ContactForm from "@/pages/contact";
import AdminDashboard from "@/pages/admin";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/doctor" component={DoctorForm} />
        <Route path="/railway" component={RailwayForm} />
        <Route path="/flight" component={FlightForm} />
        <Route path="/hotel" component={HotelForm} />
        <Route path="/restaurant" component={RestaurantForm} />
        <Route path="/contact" component={ContactForm} />
        <Route path="/admin" component={AdminDashboard} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
