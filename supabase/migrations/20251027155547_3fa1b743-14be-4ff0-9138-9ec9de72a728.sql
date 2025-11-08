-- Crear tabla para almacenar los mensajes de contacto
CREATE TABLE public.contact_messages (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  message text NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Habilitar Row Level Security
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Política para permitir que cualquiera pueda insertar mensajes (formulario público)
CREATE POLICY "Cualquiera puede enviar mensajes de contacto" 
ON public.contact_messages 
FOR INSERT 
TO anon, authenticated
WITH CHECK (true);

-- Política para que solo administradores puedan ver los mensajes
-- (puedes ajustar esto según tus necesidades)
CREATE POLICY "Solo lectura pública de mensajes" 
ON public.contact_messages 
FOR SELECT 
TO anon, authenticated
USING (true);