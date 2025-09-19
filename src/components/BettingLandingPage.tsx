import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
import { useAnalytics } from "@/hooks/useAnalytics";

const BettingLandingPage = () => {
  useAnalytics(); // Track visitors
  const telegramLink = "https://t.me/+qYMpR8zCIOZhYmY0";

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="bg-betting-blue text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-between items-center mb-4">
            <div></div>
            <Link to="/analytics">
              <Button variant="outline" size="sm" className="flex items-center gap-2 text-white border-white hover:bg-white hover:text-betting-blue">
                <BarChart3 className="h-4 w-4" />
                Analytics
              </Button>
            </Link>
          </div>
          <h1 className="text-xl md:text-2xl font-bold mb-2 leading-relaxed">
            If you want to start getting massive results like the one in the screenshot below, then MAKE SURE you participate in every activity on the channel
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Attention Arrows */}
        <div className="flex justify-center items-center gap-8 mb-6">
          <div className="animate-bounce" style={{ animationDelay: '0s' }}>
            <svg 
              width="24" 
              height="60" 
              viewBox="0 0 24 60" 
              className="text-betting-red"
            >
              {/* Long vertical line */}
              <line 
                x1="12" 
                y1="5" 
                x2="12" 
                y2="45" 
                stroke="currentColor" 
                strokeWidth="3"
                className="opacity-80"
              />
              {/* Arrow head */}
              <polygon 
                points="12,50 6,40 18,40" 
                fill="currentColor"
                className="opacity-80"
              />
            </svg>
          </div>
          <div className="animate-bounce" style={{ animationDelay: '0.3s' }}>
            <svg 
              width="24" 
              height="60" 
              viewBox="0 0 24 60" 
              className="text-betting-red"
            >
              {/* Long vertical line */}
              <line 
                x1="12" 
                y1="5" 
                x2="12" 
                y2="45" 
                stroke="currentColor" 
                strokeWidth="3"
                className="opacity-80"
              />
              {/* Arrow head */}
              <polygon 
                points="12,50 6,40 18,40" 
                fill="currentColor"
                className="opacity-80"
              />
            </svg>
          </div>
          <div className="animate-bounce" style={{ animationDelay: '0.6s' }}>
            <svg 
              width="24" 
              height="60" 
              viewBox="0 0 24 60" 
              className="text-betting-red"
            >
              {/* Long vertical line */}
              <line 
                x1="12" 
                y1="5" 
                x2="12" 
                y2="45" 
                stroke="currentColor" 
                strokeWidth="3"
                className="opacity-80"
              />
              {/* Arrow head */}
              <polygon 
                points="12,50 6,40 18,40" 
                fill="currentColor"
                className="opacity-80"
              />
            </svg>
          </div>
        </div>

        {/* First CTA Button */}
        <div className="text-center mb-8">
          <Button 
            variant="betting" 
            size="lg"
            className="w-full max-w-md"
            onClick={() => window.open(telegramLink, '_blank')}
          >
            Join Our Telegram Channel NOW for FREE!
          </Button>
        </div>

        {/* Winning Proof Section */}
        <div className="mb-8">
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img 
              src="/winning-tickets.jpeg"
              alt="Winning betting tickets showing successful predictions"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Features List */}
        <div className="mb-8">
          <div className="flex flex-col space-y-3">
            <div className="flex items-center justify-center text-lg">
              <CheckCircle className="text-betting-red mr-3 h-6 w-6" />
              <span className="font-medium">Daily expert picks</span>
            </div>
            <div className="flex items-center justify-center text-lg">
              <CheckCircle className="text-betting-red mr-3 h-6 w-6" />
              <span className="font-medium">High winning rates</span>
            </div>
            <div className="flex items-center justify-center text-lg">
              <CheckCircle className="text-betting-red mr-3 h-6 w-6" />
              <span className="font-medium">100% FREE Games</span>
            </div>
          </div>
        </div>

        {/* Middle Section */}
        <div className="text-center mb-8">
          <div className="space-y-2 mb-6">
            <p className="text-lg font-semibold text-foreground">No stress!</p>
            <p className="text-lg font-semibold text-foreground">No guesswork!</p>
            <p className="text-lg font-semibold text-foreground">Just straight winning tips delivered to you.</p>
          </div>
          
          <p className="text-lg mb-4">
            Join My Sure Odds Telegram Channel today and start cashing out with confidence.
          </p>
          
          <p className="text-xl font-bold text-betting-red mb-8">
            TODAY'S GAME DON DROP O!
          </p>
        </div>

        {/* Second CTA Button */}
        <div className="text-center mb-12">
          <Button 
            variant="betting" 
            size="lg"
            className="w-full max-w-md"
            onClick={() => window.open(telegramLink, '_blank')}
          >
            Join Our Telegram Channel NOW for FREE!
          </Button>
        </div>

        {/* Separator Line */}
        <div className="w-full h-px bg-separator mb-8"></div>

        {/* Disclaimer */}
        <div className="text-center">
          <h4 className="text-lg font-semibold mb-4">Disclaimer</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This site is not a part of the Facebook website or Facebook Inc. Additionally, this site is NOT endorsed by Facebook in any way. FACEBOOK is a trademark of FACEBOOK, inc.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BettingLandingPage;