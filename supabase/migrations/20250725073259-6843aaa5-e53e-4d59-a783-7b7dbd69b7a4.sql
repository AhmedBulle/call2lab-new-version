-- Drop the trigger and function, then recreate with proper security
DROP TRIGGER IF EXISTS update_appointments_updated_at ON public.appointments;
DROP FUNCTION IF EXISTS public.update_updated_at_column();

-- Recreate function with proper search path for security
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER 
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Recreate the trigger
CREATE TRIGGER update_appointments_updated_at
  BEFORE UPDATE ON public.appointments
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();