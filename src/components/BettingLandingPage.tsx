import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const BettingLandingPage = () => {
  const telegramLink = "https://t.me/+qYMpR8zCIOZhYmY0";

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="bg-betting-blue text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold mb-2">
            Stop Guessing and Win Big !
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold mb-2">
            No More Cut One!
          </h2>
          <h3 className="text-lg md:text-xl font-medium">
            Boom Everyday!
          </h3>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Intro Text */}
        <div className="text-center mb-8">
          <p className="text-betting-red text-lg md:text-xl font-semibold mb-8">
            We give you accurate betting predictions tailored for everyone who is tired of losing everyday.
          </p>
        </div>

        {/* Video Section */}
        <div className="mb-8">
          <div className="rounded-lg overflow-hidden shadow-lg h-80 md:h-96">
            <video 
              controls 
              className="w-full h-full object-cover object-top"
              poster=""
            >
              <source src="/prediction-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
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

        {/* First CTA Button */}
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