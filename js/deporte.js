const API_URL = "https://68a4dab82a3deed2960be00e.mockapi.io/api/deporte"; 


const formulario = document.getElementById("athleteForm");
const listaDeportistas = document.getElementById("athleteList");
const inputId = document.getElementById("athleteId");

//Listar 
function obtenerDeportistas() {
  axios.get(API_URL)
    .then(respuesta => {
      mostrarDeportistas(respuesta.data);
    })
    .catch(error => console.log("❌ Error al obtener deportistas:", error));
}

//Crear o actualizar
formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const nuevoDeportista = {
    name: document.getElementById("name").value,
    age: document.getElementById("age").value,
    sport: document.getElementById("sport").value,
    country: document.getElementById("country").value,
    image: document.getElementById("image").value,
  };

  //Actualizar
  if (inputId.value) {
    
    axios.put(`${API_URL}/${inputId.value}`, nuevoDeportista)
      .then(respuesta => {
        console.log("✅ Deportista actualizado:", respuesta.data);
        formulario.reset();
        inputId.value = "";
        obtenerDeportistas();
      })
      .catch(error => console.log("❌ Error al actualizar:", error));
  } else {
    
    //Crear
    axios.post(API_URL, nuevoDeportista)
      .then(respuesta => {
        console.log("✅ Deportista creado:", respuesta.data);
        formulario.reset();
        obtenerDeportistas();
      })
      .catch(error => console.log("❌ Error al crear:", error));
  }
});

//tarjetas
function mostrarDeportistas(deportistas) {
  listaDeportistas.innerHTML = "";
  deportistas.forEach((dep) => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "card";
    tarjeta.innerHTML = `
      <img src="${dep.image || "https://via.placeholder.com/200"}" alt="imagen">
      <h3>${dep.name}</h3>
      <p><b>Edad:</b> ${dep.age}</p>
      <p><b>Deporte:</b> ${dep.sport}</p>
      <p><b>Nacionalidad:</b> ${dep.country}</p>
      <div class="actions">
        <button class="edit" onclick="editarDeportista('${dep.id}')">Editar</button>
        <button class="delete" onclick="eliminarDeportista('${dep.id}')">Eliminar</button>
      </div>
    `;
    listaDeportistas.appendChild(tarjeta);
  });
}

//datos
function editarDeportista(id) {
  axios.get(`${API_URL}/${id}`)
    .then(respuesta => {
      const dep = respuesta.data;
      document.getElementById("name").value = dep.name;
      document.getElementById("age").value = dep.age;
      document.getElementById("sport").value = dep.sport;
      document.getElementById("country").value = dep.country;
      document.getElementById("image").value = dep.image;
      inputId.value = dep.id;
    })
    .catch(error => console.log("❌ Error al cargar deportista:", error));
}

//Eliminar
function eliminarDeportista(id) {
  if (confirm("¿Seguro que deseas eliminar este deportista?")) {
    axios.delete(`${API_URL}/${id}`)
      .then(respuesta => {
        console.log("🗑️ Deportista eliminado:", respuesta.data);
        obtenerDeportistas();
      })
      .catch(error => console.log("❌ Error al eliminar:", error));
  }
}


obtenerDeportistas();

