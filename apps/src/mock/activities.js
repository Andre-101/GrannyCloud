// web/src/mock/activities.js
export default [
  {
    id: "w1",
    title: "Taller para adultos mayores",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
    gallery: ["/img/taller1b.png", "/img/taller1c.png"],
    rating: 4,
    weekday: "Lun",
    time: "10:00–11:00",
    location: "Centro Comunitario Sur",
    desc: "Ejercicios de movilidad suave, memoria y conversación en grupo.",
    enrolled: true,
    spots: 18
  },
  {
    id: "w2",
    title: "Charla sobre digitalización",
    image: "/img/digitalizacion.png",
    gallery: ["/img/dig2.png", "/img/dig3.png"],
    rating: 3,
    weekday: "Mar",
    time: "16:30–17:30",
    location: "Sala 2 · Biblioteca Central",
    desc: "Aprende a usar correo, videollamadas y trámites en línea con seguridad.",
    enrolled: false,
    spots: 25
  },
  {
    id: "w3",
    title: "Club de lectura",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&auto=format&fit=crop&q=80",
    rating: 5,
    weekday: "Mié",
    time: "18:00–19:30",
    location: "Cafetería El Olivo",
    desc: "Leemos cuentos cortos y los comentamos en un ambiente acogedor.",
    enrolled: false,
    spots: 12
  },
  {
    id: "w4",
    title: "Gimnasia suave",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop",
    rating: 4,
    weekday: "Jue",
    time: "09:00–09:45",
    location: "Parque La Alameda",
    desc: "Estiramientos y respiración. Llevar botella de agua y gorra.",
    enrolled: true,
    spots: 20
  },
  {
    id: "w5",
    title: "Uso del smartphone",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80",
    rating: 4,
    weekday: "Vie",
    time: "11:00–12:15",
    location: "Aula 3 · Centro Tecnológico",
    desc: "WhatsApp, cámara, almacenamiento y trucos para sacarles partido.",
    enrolled: false,
    spots: 15
  },
  {
    id: "w6",
    title: "Cocina saludable",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop",
    rating: 5,
    weekday: "Sáb",
    time: "10:30–12:00",
    location: "Centro Cívico Norte",
    desc: "Recetas sencillas y ricas en fibra. Degustación al final.",
    enrolled: false,
    spots: 10
  },
  {
    id: "w7",
    title: "Yoga en silla",
    image: "/img/yoga.png",
    gallery: ["/img/yoga2.png"],
    rating: 4,
    weekday: "Lun",
    time: "17:00–17:45",
    location: "Sala multiusos · CC Sur",
    desc: "Posturas adaptadas y relajación guiada. No se requiere experiencia.",
    enrolled: false,
    spots: 22
  },
  {
    id: "w8",
    title: "Huerta urbana",
    image: "/img/huerta.png",
    rating: 3,
    weekday: "Dom",
    time: "09:30–10:30",
    location: "Terraza Verde",
    desc: "Siembra y cuidados básicos para iniciar tu propia huerta en casa.",
    enrolled: false,
    spots: 14
  }
];
