import chatNonContact from "@/assets/projects/Chat-non-contact-whatsapp.webp";

export default {
  id: 3,
  slug: "chat-non-contact-whatsapp",
  title: "Chat Non-Contact WhatsApp",
  img: [chatNonContact],
  stack: ["React", "styled-components"],
  hooks: ["useForm"],
  links: {
    demo: "https://seebaasiman.github.io/Chat-non-contact-whatsapp/",
    repo: "https://github.com/SeebaaSiman/Chat-non-contact-whatsapp",
  },
  status: "live",
  texts: {
    es: {
      tagline: "Escribí por WhatsApp a un número sin agendarlo.",
      description:
        "Para escribirle por WhatsApp a alguien sin guardar su número: elegís el país, escribís el número y se abre el chat. La app arma el enlace de WhatsApp con el código de país correcto, a partir de una lista con los prefijos de todos los países.",
      features: [
        "Lista de países con su código telefónico",
        "Abre el chat directamente en WhatsApp",
        "Instrucciones paso a paso en la misma página",
        "Textos en español e inglés",
      ],
    },
    en: {
      tagline: "Message a WhatsApp number without saving it as a contact.",
      description:
        "To message someone on WhatsApp without saving their number: pick the country, type the number and the chat opens. The app builds the WhatsApp link with the right country code, from a list with the dialing codes of every country.",
      features: [
        "Country list with dialing codes",
        "Opens the chat straight in WhatsApp",
        "Step-by-step instructions on the same page",
        "Spanish and English",
      ],
    },
  },
};
