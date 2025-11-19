const url = "https://script.google.com/macros/s/AKfycbw_4WOddW8omN6giX57s61IXV4al8Gghmj_MT9CWqefDhxNUOa0Sdk83KXXzJ_LVHjn/exec";

const map = L.map('map').setView([-38.985, -63.787], 14);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
}).addTo(map);

fetch(url)
  .then(r => r.json())
  .then(data => {
      L.geoJSON(data, {
          onEachFeature: function (feature, layer) {
              let p = feature.properties;
              let html = "<b>Reclamo</b><br>" +
                         "ID: " + p.ID + "<br>" +
                         "Fecha: " + p.fecha + "<br>" +
                         "Descripción: " + p.descripcion;
              layer.bindPopup(html);
          }
      }).addTo(map);
  })
  .catch(err => console.error("Error cargando GeoJSON:", err));
