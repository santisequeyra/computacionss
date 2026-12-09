const whatsappNumber = "5492215362423";

function whatsappLink(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const LINKS = {
  whatsapp: whatsappLink("¡Hola! Quiero hacer una consulta técnica."),
  postventa: whatsappLink("Hola, Santi. Te escribo por el equipo que retiré del taller."),
  googleProfile: "https://share.google/HTuT5In2GAcyRF3wq",
  shareWorkshop: `https://wa.me/?text=${encodeURIComponent(
    "Te paso el contacto de ComputaciónSS, servicio técnico en la ciudad de La Plata https://www.computacionss.com/"
  )}`,
  instagram: "https://www.instagram.com/ComputacionSS/",
  facebook: "https://www.facebook.com/computacionSS/",
  linkedin: "https://www.linkedin.com/company/computacionss/",
  email: "mailto:computacionss@hotmail.com",
};

export const SERVICES = [
  {
    icon: "🔧",
    title: "Reparación de PC y Notebooks",
    description:
      "Diagnóstico y reparación de equipos que no encienden, andan lento o fallan. Solución rápida y honesta.",
    accent: "pink",
  },
  {
    icon: "🧹",
    title: "Mantenimiento y limpieza",
    description:
      "Limpieza interna, cambio de pasta térmica y optimización para que tu equipo rinda como nuevo.",
    accent: "cyan",
  },
  {
    icon: "⚡",
    title: "Mejoras y upgrades",
    description:
      "Instalación de SSD, ampliación de RAM y mejoras de hardware para darle una segunda vida a tu máquina.",
    accent: "amber",
  },
  {
    icon: "🖥️",
    title: "Armado de PC",
    description:
      "Armado de equipos a medida según tu presupuesto: oficina, estudio o gaming.",
    accent: "pink",
  },
  {
    icon: "💾",
    title: "Instalación de sistemas y software",
    description:
      "Instalación de Windows, drivers, programas y respaldo de tus archivos importantes.",
    accent: "cyan",
  },
  {
    icon: "🛡️",
    title: "Eliminación de virus",
    description:
      "Limpieza de virus y malware, y configuración de protección para que no vuelva a pasar.",
    accent: "amber",
  },
];

export const STEPS = [
  {
    number: "01",
    title: "Contacto",
    description: "Escribime por WhatsApp y contame qué le pasa a tu equipo.",
  },
  {
    number: "02",
    title: "Diagnóstico",
    description: "Reviso tu equipo y te paso un presupuesto claro, sin sorpresas.",
  },
  {
    number: "03",
    title: "Solución",
    description: "Reparo tu equipo y te lo devuelvo funcionando a pleno.",
  },
];
