import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Users, Globe, Clock, Activity } from "lucide-react";
import { Link } from "react-router-dom";

interface AnalyticsData {
  id: string;
  session_id: string;
  user_agent: string;
  page_url: string;
  referrer: string;
  country: string;
  city: string;
  device_type: string;
  browser: string;
  visited_at: string;
  duration_seconds: number;
  is_active: boolean;
}

const Analytics = () => {
  const [visitors, setVisitors] = useState<AnalyticsData[]>([]);
  const [activeVisitors, setActiveVisitors] = useState(0);
  const [totalVisitors, setTotalVisitors] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    try {
      // Get all visitors from last 24 hours
      const { data: allVisitors } = await supabase
        .from('analytics')
        .select('*')
        .gte('visited_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
        .order('visited_at', { ascending: false })
        .limit(100);

      // Get active visitors (last 5 minutes) - count unique sessions
      const { count: activeCount } = await supabase
        .from('analytics')
        .select('session_id', { count: 'exact' })
        .gte('visited_at', new Date(Date.now() - 5 * 60 * 1000).toISOString());

      setVisitors(allVisitors || []);
      setActiveVisitors(activeCount || 0);
      setTotalVisitors(allVisitors?.length || 0);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
    
    // Refresh data every 30 seconds
    const interval = setInterval(fetchAnalytics, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const getDeviceIcon = (deviceType: string) => {
    switch (deviceType?.toLowerCase()) {
      case 'mobile':
        return '📱';
      case 'tablet':
        return '📱';
      case 'desktop':
        return '💻';
      default:
        return '🖥️';
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const visited = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - visited.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20 p-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20 p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Analytics Dashboard
            </h1>
            <p className="text-muted-foreground mt-2">Real-time visitor insights</p>
          </div>
          <Link to="/">
            <Button variant="outline">← Back to Home</Button>
          </Link>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Visitors</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activeVisitors}</div>
              <p className="text-xs text-muted-foreground">Last 5 minutes</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Visitors</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalVisitors}</div>
              <p className="text-xs text-muted-foreground">Last 24 hours</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Session</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {visitors.length > 0 
                  ? Math.round(visitors.reduce((acc, v) => acc + (v.duration_seconds || 0), 0) / visitors.length)
                  : 0}s
              </div>
              <p className="text-xs text-muted-foreground">Average duration</p>
            </CardContent>
          </Card>
        </div>

        {/* Visitor List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Recent Visitors
            </CardTitle>
            <CardDescription>
              Live visitor activity - updates every 30 seconds
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {visitors.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No visitors in the last 24 hours
                </div>
              ) : (
                visitors.map((visitor) => (
                  <div
                    key={visitor.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-2xl">
                        {getDeviceIcon(visitor.device_type)}
                      </div>
                      <div>
                        <div className="font-medium flex items-center gap-2">
                          {visitor.city && visitor.country && (
                            <span>{visitor.city}, {visitor.country}</span>
                          )}
                          {visitor.is_active && (
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                              Active
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {visitor.browser} • {visitor.device_type}
                        </div>
                        {visitor.referrer && (
                          <div className="text-xs text-muted-foreground">
                            From: {new URL(visitor.referrer).hostname}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        {formatTimeAgo(visitor.visited_at)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {visitor.duration_seconds > 0 && `${visitor.duration_seconds}s`}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;