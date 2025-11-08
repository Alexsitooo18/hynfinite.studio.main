import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    brand_name: "",
    email: "",
    phone: "",
    country_code: "+51",
    business_sector: "",
    team_size: "",
    goal: "",
    goal_other: "",
    budget: "",
    has_branding: "",
    additional_info: "",
  });
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Save to Supabase
      const { error } = await supabase.from("contact_messages").insert([
        {
          name: formData.name,
          email: formData.email,
          phone: `${formData.country_code}${formData.phone}`,
          service: "cotizacion",
          message: `Marca: ${formData.brand_name} | Sector: ${formData.business_sector} | Equipo: ${formData.team_size} | Objetivo: ${formData.goal === 'Otro' ? formData.goal_other : formData.goal} | Presupuesto: ${formData.budget} | Branding: ${formData.has_branding} | Info adicional: ${formData.additional_info}`,
        },
      ]);

      if (error) throw error;

      // Reset form and show modal
      setFormData({ 
        name: "", 
        brand_name: "",
        email: "", 
        phone: "", 
        country_code: "+51",
        business_sector: "",
        team_size: "",
        goal: "",
        goal_other: "",
        budget: "",
        has_branding: "",
        additional_info: ""
      });
      setShowModal(true);
    } catch (error) {
      toast.error("Error al enviar el mensaje");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-deep-space">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 gradient-hero opacity-50" />
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Illustration */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-stellar-cyan/20 mb-6">
              <span className="text-sm font-medium text-stellar-cyan">
                ✨ Solicita un Diagnóstico Gratuito
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Impulsa tu presencia y convierte tus ideas en <span className="text-stellar-cyan">resultados</span>
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Completa nuestro formulario y recibe propuesta personalizada para tu página, atada de marca y objetos.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-stellar-cyan flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold">✓</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Diagnóstico rápido y claro</h3>
                  <p className="text-white/80">
                    Analizamos tu negocio y sus objetivos para ofrecerte la mejor solución digital.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-cosmic-blue flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold">✓</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Plan de acción concreto</h3>
                  <p className="text-white/80">
                    Recibirás tu estrategia a paso para lanzar o mejorar sitio web. Solo completa tu formulario y déjanos mostrar cómo Hynfinite puede ayudarte.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="animate-scale-in">
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5 bg-black/60 backdrop-blur-lg border border-stellar-cyan/30">
              <h3 className="text-3xl font-bold text-white mb-6">
                Enviar mi cotización 🚀
              </h3>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-medium mb-2">Nombre completo *</label>
                  <Input
                    type="text"
                    placeholder="Tu nombre"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Nombre de la marca *</label>
                  <Input
                    type="text"
                    placeholder="Tu marca"
                    value={formData.brand_name}
                    onChange={(e) => setFormData({ ...formData, brand_name: e.target.value })}
                    required
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-medium mb-2">Correo *</label>
                  <Input
                    type="email"
                    placeholder="tu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Teléfono *</label>
                  <div className="flex gap-2">
                    <Select value={formData.country_code} onValueChange={(value) => setFormData({ ...formData, country_code: value })}>
                      <SelectTrigger className="bg-white/20 border-white/30 text-white w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="+51">🇵🇪 Perú +51</SelectItem>
                        <SelectItem value="+52">🇲🇽 México +52</SelectItem>
                        <SelectItem value="+54">🇦🇷 Argentina +54</SelectItem>
                        <SelectItem value="+56">🇨🇱 Chile +56</SelectItem>
                        <SelectItem value="+57">🇨🇴 Colombia +57</SelectItem>
                        <SelectItem value="+593">🇪🇨 Ecuador +593</SelectItem>
                        <SelectItem value="+598">🇺🇾 Uruguay +598</SelectItem>
                        <SelectItem value="+591">🇧🇴 Bolivia +591</SelectItem>
                        <SelectItem value="+55">🇧🇷 Brasil +55</SelectItem>
                        <SelectItem value="+507">🇵🇦 Panamá +507</SelectItem>
                        <SelectItem value="+506">🇨🇷 Costa Rica +506</SelectItem>
                        <SelectItem value="+503">🇸🇻 El Salvador +503</SelectItem>
                        <SelectItem value="+502">🇬🇹 Guatemala +502</SelectItem>
                        <SelectItem value="+504">🇭🇳 Honduras +504</SelectItem>
                        <SelectItem value="+505">🇳🇮 Nicaragua +505</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      type="tel"
                      placeholder="999 999 999"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/60 flex-1"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">¿A qué rubro pertenece tu negocio? *</label>
                <Select value={formData.business_sector} onValueChange={(value) => setFormData({ ...formData, business_sector: value })}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="Selecciona tu rubro" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Negocios y servicios">Negocios y servicios</SelectItem>
                    <SelectItem value="Salud, bienestar y deporte">Salud, bienestar y deporte</SelectItem>
                    <SelectItem value="Gastronomía y alimentos">Gastronomía y alimentos</SelectItem>
                    <SelectItem value="Comercio, productos y marcas">Comercio, productos y marcas</SelectItem>
                    <SelectItem value="Educación y formación">Educación y formación</SelectItem>
                    <SelectItem value="Industrial, construcción y tecnología">Industrial, construcción y tecnología</SelectItem>
                    <SelectItem value="Arte, cultura y entretenimiento">Arte, cultura y entretenimiento</SelectItem>
                    <SelectItem value="Turismo y experiencias">Turismo y experiencias</SelectItem>
                    <SelectItem value="ONG, fundación y proyectos sociales">ONG, fundación y proyectos sociales</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">👥 ¿Cuántas personas trabajan actualmente contigo? *</label>
                <Select value={formData.team_size} onValueChange={(value) => setFormData({ ...formData, team_size: value })}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="Selecciona" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="solo">Solo yo</SelectItem>
                    <SelectItem value="2-5">2–5</SelectItem>
                    <SelectItem value="6-10">6–10</SelectItem>
                    <SelectItem value="10+">Más de 10</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">🎯 ¿Qué buscas conseguir con tu landing page? *</label>
                <Select value={formData.goal} onValueChange={(value) => setFormData({ ...formData, goal: value })}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="Selecciona tu objetivo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Captar leads">Captar leads</SelectItem>
                    <SelectItem value="Vender un producto">Vender un producto</SelectItem>
                    <SelectItem value="Mostrar servicios">Mostrar servicios</SelectItem>
                    <SelectItem value="Agendar citas">Agendar citas</SelectItem>
                    <SelectItem value="Lanzar campaña puntual">Lanzar campaña puntual</SelectItem>
                    <SelectItem value="Otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.goal === "Otro" && (
                <div>
                  <Input
                    type="text"
                    placeholder="Especifica tu objetivo..."
                    value={formData.goal_other}
                    onChange={(e) => setFormData({ ...formData, goal_other: e.target.value })}
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                  />
                </div>
              )}

              <div>
                <label className="block text-white font-medium mb-2">💸 ¿Tienes un presupuesto estimado para este proyecto? *</label>
                <Select value={formData.budget} onValueChange={(value) => setFormData({ ...formData, budget: value })}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="Selecciona un rango" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="<120">Menos de $120 USD — Busco algo sencillo y funcional.</SelectItem>
                    <SelectItem value="120-180">Entre $120 y $180 USD — Quiero algo visual y profesional sin complicaciones.</SelectItem>
                    <SelectItem value="180-250">Entre $180 y $250 USD — Busco una landing personalizada con dominio y hosting.</SelectItem>
                    <SelectItem value="250-320">Entre $250 y $320 USD — Quiero una landing completa, con IA y estilo premium.</SelectItem>
                    <SelectItem value="320+">Más de $320 USD — Necesito algo especial o con integraciones avanzadas.</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">🎨 ¿Tienes logo, paleta o identidad visual definida? *</label>
                <Select value={formData.has_branding} onValueChange={(value) => setFormData({ ...formData, has_branding: value })}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="Selecciona" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sí">Sí</SelectItem>
                    <SelectItem value="No">No</SelectItem>
                    <SelectItem value="En proceso">En proceso</SelectItem>
                    <SelectItem value="Quiero añadirlo junto a la landing">Quiero añadirlo junto a la landing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">🗣️ ¿Algo más que debamos saber sobre tu proyecto?</label>
                <Textarea
                  placeholder="Comparte cualquier detalle adicional..."
                  value={formData.additional_info}
                  onChange={(e) => setFormData({ ...formData, additional_info: e.target.value })}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60 min-h-[100px]"
                />
              </div>

              <p className="text-sm text-gray-400 text-center opacity-80" style={{ fontFamily: 'Inter, Poppins, sans-serif' }}>
                Protegemos tu privacidad. No compartiremos tu información.
              </p>

              <Button
                type="submit"
                disabled={isSubmitting}
                size="lg"
                className="w-full bg-white text-cosmic-blue hover:bg-white/90 hover:scale-105 font-bold text-lg transition-smooth group"
              >
                {isSubmitting ? "Enviando..." : (
                  <>
                    Enviar mi cotización <span className="group-hover:animate-pulse">🚀</span>
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Modal de confirmación */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="glass rounded-2xl p-8 max-w-md mx-4 text-center animate-scale-in bg-background/90">
            <div className="w-16 h-16 rounded-full bg-stellar-cyan/20 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-stellar-cyan animate-scale-in" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              ¡Gracias por tu interés!
            </h3>
            <p className="text-muted-foreground mb-6">
              Nuestro equipo se pondrá en contacto contigo apenas tengamos tu presupuesto listo.
            </p>
            <Button
              onClick={() => setShowModal(false)}
              className="bg-cosmic-blue text-white hover:bg-cosmic-blue/90"
            >
              Cerrar
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;
