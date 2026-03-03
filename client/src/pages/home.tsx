import { Link } from "wouter";
import { Stethoscope, Train, Plane, Hotel, UtensilsCrossed, MessageSquare, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const systems = [
  { name: "Doctor Appointments", desc: "Test healthcare scheduling flows", icon: Stethoscope, href: "/doctor", color: "bg-blue-50 text-blue-600 border-blue-200" },
  { name: "Railway Tickets", desc: "Automate train booking scenarios", icon: Train, href: "/railway", color: "bg-emerald-50 text-emerald-600 border-emerald-200" },
  { name: "Flight Booking", desc: "Test complex airline reservations", icon: Plane, href: "/flight", color: "bg-sky-50 text-sky-600 border-sky-200" },
  { name: "Hotel Rooms", desc: "Verify hospitality booking systems", icon: Hotel, href: "/hotel", color: "bg-violet-50 text-violet-600 border-violet-200" },
  { name: "Restaurant Reservation", desc: "Automate dining table workflows", icon: UtensilsCrossed, href: "/restaurant", color: "bg-orange-50 text-orange-600 border-orange-200" },
  { name: "Contact Us", desc: "Test generic lead capture forms", icon: MessageSquare, href: "/contact", color: "bg-rose-50 text-rose-600 border-rose-200" },
];

export default function Home() {
  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-6 pt-8">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
          AI Voice Automation <span className="text-muted-foreground block mt-2">Testing Platform</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground">
          A centralized suite of perfectly structured forms designed for validating AI-driven voice automation agents and web automation scripts.
        </p>
      </div>

      {/* Systems Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
        {systems.map((sys) => (
          <Link key={sys.name} href={sys.href}>
            <Card className="group cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-border/50 bg-card overflow-hidden">
              <CardContent className="p-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${sys.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <sys.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{sys.name}</h3>
                <p className="text-muted-foreground mb-6 h-10">{sys.desc}</p>
                <div className="flex items-center text-sm font-semibold text-primary">
                  Launch System <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
