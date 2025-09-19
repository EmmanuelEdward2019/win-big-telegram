-- Fix security issues by setting search_path on functions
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
$$ LANGUAGE plpgsql SET search_path = public;

CREATE OR REPLACE FUNCTION get_active_visitors_count()
RETURNS INTEGER AS $$
BEGIN
  RETURN (
    SELECT COUNT(DISTINCT session_id) 
    FROM public.analytics 
    WHERE visited_at > now() - INTERVAL '5 minutes'
  );
END;
$$ LANGUAGE plpgsql SET search_path = public;