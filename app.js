const trip = {
  title: "Ruta Asturias",
  days: [
    {
      id: "dia-1",
      day: "Dia 1",
      title: "Sevilla a Oviedo",
      route: "Sevilla -> Mieres -> Oviedo",
      image: "./assets/photos/bendones.webp",
      imagePlacement: "stay",
      schedule: [
        "Salida a las 7:00 desde Sevilla por la A-66, Ruta de la Plata.",
        "Parada para desayunar durante el trayecto.",
        "Llegada estimada a Asturias entre las 15:30 y las 16:00.",
        "Comida en Bar Seva, Mieres.",
        "Llegada a Oviedo entre las 17:00 y las 17:30.",
        "Paseo por el centro y compra rapida para cenar en el hotel.",
        "Llegada al alojamiento antes de las 20:00."
      ],
      highlights: [
        "Tarde suave para aterrizar el viaje sin prisas.",
        "Primera toma de contacto con el centro de Oviedo.",
        "Plan perfecto para dejar todo listo antes del dia de ciudad."
      ],
      food: [
        {
          label: "Comida",
          text: "Bar Seva, en Mieres. Menu diario entre 11 y 15 euros."
        },
        {
          label: "Cena",
          text: "Compra en super para cenar tranquilos en el hotel."
        }
      ],
      notes: [
        "Conviene decidir antes de llegar donde aparcar en Oviedo.",
        "Dia largo de coche, asi que mejor mantener la tarde ligera."
      ],
      stay: [
        "El Mirador de Bendones, a 6 km de Oviedo.",
        "Desayuno incluido.",
        "Precio: 216 euros.",
        "Con bono: 141 euros."
      ]
    },
    {
      id: "dia-2",
      day: "Dia 2",
      title: "Oviedo ciudad",
      route: "Oviedo",
      image: "./assets/photos/ovieu.jpg",
      imagePlacement: "top",
      imageCaption: "La Regenta, Oviedo",
      schedule: [
        "Salida sobre las 10:00 rumbo al centro.",
        "Aparcamiento gratis recomendado en El Campillin.",
        "Visita guiada de 10:45 a 12:45.",
        "Hay que estar 10 minutos antes en la Plaza de Alfonso II El Casto, junto a la estatua de La Regenta.",
        "Comida reservada en Las Guelas a las 15:00",
        "Tarde de compras, paseo y merienda.",
        "Cena reservada a las 21:00."
      ],
      highlights: [
        "Pasteleria Camilo de Blas para probar el carbayon.",
        "Merienda en Confiteria Ovetus o Rialto.",
        "Parque Campo de San Francisco.",
        "Tiendas: Asturias Encantada y Brocantia."
      ],
      food: [
        {
          label: "Comida",
          text: "Sidreria Las Guelas, en Gascona. Buen sitio para entrante y cachopo."
        },
        {
          label: "Cena",
          text: "La Quinta de Adri. Reserva a las 21:00. Aproximadamente 13,25 euros por persona."
        }
      ],
      notes: [
        "Calle Fernando Alonso: unas 60 plazas y a 12 minutos andando.",
        "Calle Otero: mas de 200 plazas y entre 15 y 20 minutos del centro.",
        "La linea A2 conecta la zona de Calle Otero con el centro."
      ],
      stay: [
        "Segunda noche en El Mirador de Bendones."
      ]
    },
    {
      id: "dia-3",
      day: "Dia 3",
      title: "Aviles y Gijon",
      route: "Oviedo -> Aviles -> Gijon -> Oviedo",
      image: "./assets/photos/gijon.png",
      imagePlacement: "top",
      imageCaption: "Panoramica de Gijon",
      schedule: [
        "Salida a las 10:00 hacia Aviles.",
        "Aparcar en el parking de la calle Valdes Salas.",
        "Recorrido por Aviles y despues salto a Gijon.",
        "Comida en Gijon con menu del dia.",
        "Vuelta a Oviedo para una cena sencilla."
      ],
      highlights: [
        "Aviles: casco historico, calle Galiana, barrio de Sabugo, paseo por la ria e Iglesia de Santo Tomas de Canterbury.",
        "Confiteria Polledo para probar la maranuela.",
        "Gijon: Cimadevilla, Plaza Mayor, Plaza del Marques, Torre del Reloj, Mercado del Sur y Cerro de Santa Catalina.",
        "Alternativa o extra: playa de San Lorenzo y Museo del Pueblo de Asturias, que es gratis."
      ],
      food: [
        {
          label: "Comida",
          text: "Elegir sobre la marcha en Gijon entre El Tendido, Sidreria Sobinagu, Parrilla Belmonte, Sidreria Hermanos Blanco, El Jamonar o El Sauco."
        },
        {
          label: "Cena",
          text: "Algo barato o compra de super al volver a Oviedo."
        }
      ],
      notes: [
        "Dia de bastante movimiento, mejor no apretar demasiado las visitas.",
        "Gijon permite adaptar el plan segun tiempo o energia."
      ],
      stay: [
        "Ultima noche en El Mirador de Bendones."
      ]
    },
    {
      id: "dia-4",
      day: "Dia 4",
      title: "Nava, Redes y Cangas",
      route: "Oviedo -> Nava -> Redes -> Cangas de Onis",
      image: "./assets/photos/soto.avif",
      imagePlacement: "middle",
      imageCaption: "Soto de Agues",
      schedule: [
        "Salida de Oviedo por la manana.",
        "Parada en Nava para visitar el Museo de la Sidra.",
        "Comida en Casa Colo.",
        "Continuacion hacia el Parque Natural de Redes.",
        "Paseo tranquilo por Soto de Agues y Ladines.",
        "Llegada final a Cangas de Onis."
      ],
      highlights: [
        "Casa Colo como parada clave para tomar la fabada.",
        "Soto de Agues para aparcar, caminar poco y ver el rio.",
        "Ladines como pueblo pequeno, autentico y muy visual.",
        "Plan ideal para disfrutar la naturaleza sin hacer una ruta larga."
      ],
      food: [
        {
          label: "Comida",
          text: "Casa Colo. Fabada marcada como imprescindible. Unos 28 euros por persona."
        },
        {
          label: "Cena",
          text: "Taberna Asturcelta en Cangas. Cachopin de solomillo y alguna tapa mas. Unos 23 euros por persona."
        }
      ],
      notes: [
        "Tiempo recomendado en Redes: unas 2 horas entre ambos puntos, sin prisas.",
        "Dia de transicion entre base urbana y base mas cercana a costa y montaña."
      ],
      stay: [
        "Apartamentos El Llanin, a 3 km de Cangas de Onis.",
        "Precio: 113 euros."
      ]
    },
    {
      id: "dia-5",
      day: "Dia 5",
      title: "Llanes, playas y Ribadesella",
      route: "Cangas -> Llanes -> playas -> Ribadesella -> Cangas",
      image: "./assets/photos/playa.webp",
      imagePlacement: "middle",
      imageCaption: "Playa de Torimbia (Llanes)",
      schedule: [
        "Posible opcion de Covadonga segun ganas y tiempo.",
        "Manana centrada en Llanes y sus playas.",
        "Comida en Llanes.",
        "Tarde de playa y tramo final en Ribadesella.",
        "Cena alli antes de volver a Cangas."
      ],
      highlights: [
        "Casco historico de Llanes y Cubos de la Memoria.",
        "Playa de Cuevas del Mar, muy fotogenica entre roca y agua.",
        "Playa de Poo, cercana y muy querida por la gente de la zona.",
        "Ribadesella al caer la tarde para cerrar el dia con ambiente."
      ],
      food: [
        {
          label: "Comida",
          text: "La Provenzal. Menu del dia por unos 14 euros por persona."
        },
        {
          label: "Cena",
          text: "Sidreria El Tarteru, en Ribadesella. Medio cachopo y otra racion. Unos 18 euros por persona."
        }
      ],
      notes: [
        "Dia muy flexible y perfecto para lucir fotos bonitas.",
        "Covadonga se queda como opcion y no como obligacion."
      ],
      stay: [
        "Segunda noche en Apartamentos El Llanin."
      ]
    },
    {
      id: "dia-6",
      day: "Dia 6",
      title: "Vuelta a Sevilla",
      route: "Cangas de Onis -> Sevilla",
      image: "./assets/photos/asturias.jpg",
      imagePlacement: "bottom",
      hideStay: true,
      schedule: [
        "Salida desde Cangas de Onis.",
        "Jornada de vuelta hacia Sevilla."
      ],
      highlights: [
        "Dia pensado para viajar sin cargarlo con mas planes.",
        "Buen momento para desayunar con calma y salir ordenados."
      ],
      food: [
        {
          label: "Ruta",
          text: "Elegir paradas sobre la marcha segun hambre y trafico."
        }
      ],
      notes: [
        "Conviene dejar el coche preparado la noche anterior.",
        "Ultimo vistazo a compras o recuerdos antes de salir."
      ],
      stay: [
        "Fin de la ruta."
      ]
    }
  ]
};

const nav = document.querySelector("#day-nav");
const grid = document.querySelector("#days-grid");
const stats = document.querySelector("#hero-stats");
const template = document.querySelector("#day-template");

const statItems = [
  {
    small: "Alojamientos",
    strong: "2 bases",
    text: "Oviedo para ciudad y Cangas de Onis para el tramo mas paisajistico."
  },
  {
    small: "Comidas marcadas",
    strong: "9 paradas",
    text: "Entre menus del dia, cachopos, sidra y la fabada que no se perdona."
  },
  {
    small: "Ritmo",
    strong: "Flexible",
    text: "Cada jornada tiene guia clara, pero deja espacio para cambiar segun apetencia."
  }
];

function buildStats() {
  statItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "stat-card";
    card.innerHTML = `
      <small>${item.small}</small>
      <strong>${item.strong}</strong>
      <p>${item.text}</p>
    `;
    stats.appendChild(card);
  });
}

function buildNav(days) {
  days.forEach((entry) => {
    const link = document.createElement("a");
    link.className = "day-link";
    link.href = `#${entry.id}`;
    link.innerHTML = `
      <div>
        <strong>${entry.day}</strong>
        <span>${entry.title}</span>
      </div>
      <span>Ver</span>
    `;
    nav.appendChild(link);
  });
}

function fillList(listNode, items, formatter) {
  items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = formatter(item);
    listNode.appendChild(li);
  });
}

function buildDays(days) {
  days.forEach((entry) => {
    const fragment = template.content.cloneNode(true);
    const card = fragment.querySelector("[data-day-card]");
    const number = fragment.querySelector(".day-number");
    const title = fragment.querySelector(".day-title");
    const route = fragment.querySelector(".day-route");
    const stayPanel = fragment.querySelector(".stay-panel");
    const stayLayout = fragment.querySelector(".stay-layout");
    const stayImage = fragment.querySelector(".stay-photo-frame .day-photo");
    const stayPlaceholder = fragment.querySelector(".stay-photo-frame .photo-placeholder");
    const featureMedia = fragment.querySelector("[data-feature-photo]");
    const featureImage = fragment.querySelector("[data-feature-photo] .feature-photo");
    const featurePlaceholder = fragment.querySelector("[data-feature-photo] .photo-placeholder");
    const featureCaption = fragment.querySelector("[data-feature-photo] .photo-caption");
    const middleMedia = fragment.querySelector("[data-middle-photo]");
    const middleImage = fragment.querySelector("[data-middle-photo] .feature-photo");
    const middlePlaceholder = fragment.querySelector("[data-middle-photo] .photo-placeholder");
    const middleCaption = fragment.querySelector("[data-middle-photo] .photo-caption");
    const bottomMedia = fragment.querySelector("[data-bottom-photo]");
    const bottomImage = fragment.querySelector("[data-bottom-photo] .feature-photo");
    const bottomPlaceholder = fragment.querySelector("[data-bottom-photo] .photo-placeholder");
    const bottomCaption = fragment.querySelector("[data-bottom-photo] .photo-caption");
    const timeline = fragment.querySelector(".timeline");
    const highlights = fragment.querySelector(".highlights");
    const food = fragment.querySelector(".food-list");
    const notes = fragment.querySelector(".notes-list");
    const stay = fragment.querySelector(".stay-content");

    card.id = entry.id;
    number.textContent = entry.day;
    title.textContent = entry.title;
    route.textContent = entry.route;

    if (entry.hideStay) {
      stayPanel.classList.add("hidden");
    }

    if (entry.image) {
      const alt = `${entry.title}, ruta por Asturias`;

      if (entry.imagePlacement === "top") {
        featureMedia.style.display = "block";
        featureImage.src = entry.image;
        featureImage.alt = alt;
        featureImage.style.display = "block";
        featurePlaceholder.style.display = "none";
        featureCaption.textContent = entry.imageCaption || "";
        stayLayout.classList.add("text-only");
      } else if (entry.imagePlacement === "middle") {
        middleMedia.style.display = "block";
        middleImage.src = entry.image;
        middleImage.alt = alt;
        middleImage.style.display = "block";
        middlePlaceholder.style.display = "none";
        middleCaption.textContent = entry.imageCaption || "";
        stayLayout.classList.add("text-only");
      } else if (entry.imagePlacement === "bottom") {
        bottomMedia.style.display = "block";
        bottomImage.src = entry.image;
        bottomImage.alt = alt;
        bottomImage.style.display = "block";
        bottomPlaceholder.style.display = "none";
        bottomCaption.textContent = entry.imageCaption || "";
      } else {
        stayImage.src = entry.image;
        stayImage.alt = alt;
        stayImage.style.display = "block";
        stayPlaceholder.style.display = "none";
      }
    }

    fillList(timeline, entry.schedule, (item) => item);
    fillList(highlights, entry.highlights, (item) => item);
    fillList(
      food,
      entry.food,
      (item) => `<span class="food-label">${item.label}</span>${item.text}`
    );
    fillList(notes, entry.notes, (item) => item);
    fillList(stay, entry.stay, (item) => `<strong>${item}</strong>`);

    grid.appendChild(fragment);
  });
}

buildStats();
buildNav(trip.days);
buildDays(trip.days);
