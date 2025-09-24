document.addEventListener("DOMContentLoaded", () => {
  // Configuración de Firebase
  const firebaseConfig = {
    apiKey: "AIzaSyD5zOvdI2kwDEL1rOgt3SFvUwQjYOhTaiQ",
    authDomain: "wheatherapp2025.firebaseapp.com",
    databaseURL: "https://wheatherapp2025-default-rtdb.firebaseio.com",
    projectId: "wheatherapp2025",
    storageBucket: "wheatherapp2025.appspot.com",
    messagingSenderId: "846720150077",
    appId: "1:846720150077:web:7bdc3b71716bd1675d9854"
  };
 
  firebase.initializeApp(firebaseConfig);
  const db = firebase.database();
 
  // Escuchar datos en tiempo real desde Firebase
  db.ref('weather').on('value', snapshot => {
    const datos = snapshot.val();
    if (datos) {
      document.getElementById('HumedadId').textContent = datos.humedad + '%';
      document.getElementById('TemperaturaId').textContent = datos.temperatura + '°C';
      document.getElementById('PresionId').textContent = datos.presion + ' mmHg';
    }
  });
 
  // Obtener fecha y ubicación desde ipapi.co
  fetch('https://ipapi.co/json/')
    .then(response => response.json())
    .then(data => {
      const fecha = new Date().toLocaleDateString('es-MX', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
 
      const ciudad = data.city;
      const region = data.region;
      const pais = data.country_name;
 
      document.getElementById('infoFechaUbicacion').textContent =
        `Hoy es ${fecha} en Monterrey, Nuevo León, México`;
    })
    .catch(error => {
      document.getElementById('infoFechaUbicacion').textContent =
        'No se pudo cargar la fecha y ubicación';
      console.error('Error al obtener datos de fecha:', error);
    });
});
