// Create Map

var map = L.map('map').setView([18.6725,78.0941],13)

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
attribution:'© OpenStreetMap'
}).addTo(map)


// Truck Source Location

var source = [18.6725,78.0941]

// Garbage Bin Destination

var destination = [18.6820,78.1020]


// Add Markers

L.marker(source).addTo(map).bindPopup("Garbage Truck")

L.marker(destination).addTo(map).bindPopup("Garbage Bin")



// Get Route

getRoute()



function getRoute(){

var url =
`https://router.project-osrm.org/route/v1/driving/
${source[1]},${source[0]};
${destination[1]},${destination[0]}
?overview=full&geometries=geojson`

fetch(url)

.then(res=>res.json())

.then(data=>{

var route = data.routes[0]

var distance = route.distance / 1000

document.getElementById("distance").innerText =
distance.toFixed(2)



// CALL CALCULATIONS

calculateFuel(distance)

calculateCarbon(distance)



// Draw Route Line

var coordinates =
route.geometry.coordinates.map(c=>[c[1],c[0]])

L.polyline(coordinates,{color:'blue'}).addTo(map)

})

}



// Fuel Cost Calculation

function calculateFuel(distance){

var mileage = 15

var fuelPrice = 105

var fuelUsed = distance / mileage

var cost = fuelUsed * fuelPrice

document.getElementById("fuel").innerText =
cost.toFixed(2)

}



// Carbon Emission Calculation

function calculateCarbon(distance){

var emissionFactor = 0.192

var carbon = distance * emissionFactor

document.getElementById("carbon").innerText =
carbon.toFixed(2)

}



// Bin Level Monitoring

var bins = [

{lat:18.676,lng:78.095,level:20},

{lat:18.678,lng:78.099,level:65},

{lat:18.680,lng:78.103,level:90}

]

bins.forEach(bin=>{

var color

if(bin.level < 50)
color="green"

else if(bin.level < 80)
color="yellow"

else
color="red"


var marker = L.circleMarker(
[bin.lat,bin.lng],
{
radius:10,
color:color
}).addTo(map)

marker.bindPopup("Bin Level: "+bin.level+"%")


if(bin.level > 80)
alert("Notification: Bin Full!")

})
// BIN LEVEL GRAPH

var ctx = document.getElementById("binChart")

new Chart(ctx,{

type:'bar',

data:{
labels:["Bin 1","Bin 2","Bin 3"],

datasets:[{

label:"Bin Fill Level (%)",

data:[20,65,90],

backgroundColor:[
"green",
"yellow",
"red"
]

}]
},

options:{
responsive:true
}

})



// CARBON GRAPH

var ctx2 = document.getElementById("carbonChart")

new Chart(ctx2,{

type:'pie',

data:{
labels:["Fuel Used","Carbon Emission"],

datasets:[{

data:[30,70],

backgroundColor:[
"#ff9800",
"#4caf50"
]

}]
}

})