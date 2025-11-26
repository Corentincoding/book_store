<template>
  <div class="flex flex-col w-full gap-4 p-4">
    <h1>Page météo</h1>

    <!-- Champ de recherche -->
    <div>
      <label for="location-input">Entrez une localisation :</label>
      <input
        id="location-input"
        type="text"
        v-model="location"
        placeholder="Ex: Paris, London, New York"
        class="border p-2 rounded"
        @keyup.enter="searchCities"
      />
    </div>

    <!-- Liste des villes trouvées -->
    <div v-if="cityResults.length > 1" class="mt-4 border p-3 rounded">
      <h2>Nous avons trouvé plusieurs villes :</h2>
      <ul>
        <li
          v-for="(city, index) in cityResults"
          :key="index"
          class="cursor-pointer hover:bg-gray-100 p-1"
          @click="selectCity(city)"
        >
          📍 {{ city.name }} — {{ city.country }}
        </li>
      </ul>
    </div>

    <!-- Si une seule ville, on affiche directement la météo -->
  <div v-if="forecast && cityResults.length <= 1" class="mt-4">
    <h2>Météo pour {{ selectedCityName }} :</h2>


    <p>
      <strong>Condition :</strong> {{ forecast.current.condition.text }}
    </p>

    <p>
      <strong>Température :</strong> {{ forecast.current.temp_c }}°C
    </p>

    <p>
      <strong>Vent :</strong> {{ forecast.current.wind_kph }} km/h
    </p>

    <p>
      <strong>Humidité :</strong> {{ forecast.current.humidity }}%
    </p>

    <p>
      <strong>Dernière mise à jour :</strong> {{ forecast.current.last_updated }}
    </p>
  </div>

  <div class="map-container mt-4">
    <div id="map"></div>
  </div>
</div>

</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { weatherService } from "@/services/weatherService";
import L from "leaflet";

const location = ref("");
const cityResults = ref<any[]>([]);
const forecast = ref(null);
const selectedCityName = ref("");

async function searchCities() {
  if (!location.value) return;

  // 1. Chercher la liste des villes
  const results = await weatherService.searchLocation(location.value);
  cityResults.value = results;

  // 2. Si une seule ville → afficher la météo immédiatement
  if (results.length === 1) {
    selectCity(results[0]);
  }
}

async function selectCity(city: any) {
  selectedCityName.value = `${city.name}, ${city.country}`;

  const data = await weatherService.getForecastForLocation(city.name);

  // Ton service retourne sûrement la météo formatée
  forecast.value = data;

  // On vide la liste des choix car la ville est sélectionnée
  cityResults.value = [];
}

onMounted(() => {
  const map = L.map('map').setView([48.8566, 2.3522], 5); // Centré sur Paris par défaut

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

   map.on("click", async (e: L.LeafletMouseEvent) => {
    const { lat, lng } = e.latlng;
    console.log("Clicked coordinates:", lat, lng);

    // Appel WeatherAPI via ton service
    const forecastCoord = await weatherService.getForecastForCoords(lat, lng);
    console.log(forecastCoord);
    forecast.value = forecastCoord;
    selectedCityName.value = `${forecastCoord.location.name}, ${forecastCoord.location.country}`;
  });
});

</script>


<style scoped>

#map {
  height: 400px;
  width: 800px;
  margin-top: 20px;
}

.mt-4 {
  margin-top: 1rem;
}

.border {
  border: 1px solid #ccc;
}


.map-container {
  width: 100%;
  height: 400px;
  margin-top: 20px;
}


</style>
