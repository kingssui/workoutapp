import { Map as LeafletMap, TileLayer, Marker } from "leaflet";

const map = new LeafletMap("map").setView([-1.2864, 36.8172], 15);

new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

async function getLocation(city) {
  let link =
    "https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + city;
    let response=await fetch(link)
    let data=await response.json()
    let lat=data[0].lat
    let lon=data[0].lon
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
 }