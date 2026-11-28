import { Map as LeafletMap, TileLayer, Marker } from "leaflet";
import { GeoJSON } from "leaflet";
const map = new LeafletMap("map").setView([ -1.2921, 36.8219 ], 10);

new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

async function getLocation(city) {
  let link =
   'https://photon.komoot.io/api/?limit=1&q=' + city;
    let response=await fetch(link)
    let data=await response.json()
    let lat=data.features[0].geometry.coordinates[1]
    let lon=data.features[0].geometry.coordinates[0]
    return [lat,lon]
}
let setbutton=document.getElementById("set")
setbutton.addEventListener('click', showmap);
  
 async function showmap() {
    let startlocation=document.getElementById("startlocation").value
    let endlocation=document.getElementById("endlocation").value
    //get lat and lon
    let startlatlon=await getLocation(startlocation)
    let endlatlon=await getLocation(endlocation)
    console.log(startlatlon)
    console.log(endlatlon)
    //add markers to the map
    let startmarker=new Marker(startlatlon).addTo(map)

    let endmarker=new Marker(endlatlon).addTo(map)

    MARKERS.push(startmarker)
    MARKERS.push(endmarker)
    let link="https://router.project-osrm.org/route/v1/driving/" + startlatlon[1] + "," + startlatlon[0] + ";" + endlatlon[1] + "," + endlatlon[0] + "?overview=full&geometries=geojson"
    
    let response=await fetch(link)
    let data=await response.json()
   let route=data.routes[0].geometry
   //draw the route on the map
   let drawnRoute=new GeoJSON(route).addTo(map)
   map.fitBounds (drawnRoute.getBounds())
   let time=document.getElementById("time")
 time.textContent = "Estimated Time: " + data.routes[0].duration.toFixed(2)/60 + " minutes";
   DRIVES.push({distance: data.routes[0].distance, duration: data.routes[0].duration})
   showChart()
 }