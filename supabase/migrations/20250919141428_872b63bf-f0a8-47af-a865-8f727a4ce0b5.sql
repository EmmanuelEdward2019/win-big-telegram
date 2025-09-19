-- Create analytics table for visitor tracking
CREATE TABLE public.analytics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  user_agent TEXT,
  ip_address TEXT,
  page_url TEXT NOT NULL,
  referrer TEXT,
  country TEXT,
  city TEXT,
  device_type TEXT,
  browser TEXT,
  visited_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  duration_seconds INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true
);

-- Create index for better performance
CREATE INDEX idx_analytics_session_id ON public.analytics(session_id);
CREATE INDEX idx_analytics_visited_at ON public.analytics(visited_at);
CREATE INDEX idx_analytics_is_active ON public.analytics(is_active);

-- Enable Row Level Security (make it publicly readable for analytics)
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (since this is analytics data)
CREATE POLICY "Analytics data is publicly readable" 
ON public.analytics 
FOR SELECT 
USING (true);

CREATE POLICY "Analytics data can be inserted by anyone" 
ON public.analytics 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Analytics data can be updated by anyone" 
ON public.analytics 
FOR UPDATE 
USING (true);

-- Create function to update visitor duration
CREATE OR REPLACE FUNCTION update_visitor_duration(
  session_id_param TEXT,
  duration_param INTEGER
)
RETURNS VOID AS $$
BEGIN
  UPDATE public.analytics 
  SET duration_seconds = duration_param, 
      is_active = false
  WHERE session_id = session_id_param 
  AND is_active = true;
END;
$$ LANGUAGE plpgsql;

-- Create function to get active visitors count
CREATE OR REPLACE FUNCTION get_active_visitors_count()
RETURNS INTEGER AS $$
BEGIN
  RETURN (
    SELECT COUNT(DISTINCT session_id) 
    FROM public.analytics 
    WHERE visited_at > now() - INTERVAL '5 minutes'
  );
END;
$$ LANGUAGE plpgsql;