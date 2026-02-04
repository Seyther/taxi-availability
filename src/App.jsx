import { useState, useEffect } from 'react'
import Map, { Marker } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";

function App() {  
  const [coordinates, setCoordinates] = useState([]);
  const [numTaxi, setNumTaxi] = useState(0);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const refreshInterval = 60000
  const taxiAvailabilityUrl = "https://api.data.gov.sg/v1/transport/taxi-availability"
  const mapStyleUrl = "https://www.onemap.gov.sg/maps/json/raster/mbstyle/Default.json"

  useEffect(()=>{
    const loadData= async() => {
      const response = await fetch(taxiAvailabilityUrl);
      const taxi_data = await response.json();
      setCoordinates(taxi_data.features[0].geometry.coordinates);
      setNumTaxi(taxi_data.features[0].properties.taxi_count);
      setLastUpdate(new Date())
    }

    loadData()

    const intervalId = setInterval(loadData, refreshInterval)

    return ()=>clearInterval(intervalId)
  }, [])

  return (
    <>
      <div>Number of Available Taxi: {numTaxi}, Last Updated: {lastUpdate.toLocaleDateString()} {lastUpdate.toLocaleTimeString()}</div>
      <Map
        maxBounds={[103.596, 1.1443, 104.1, 1.4835]}
        mapStyle={mapStyleUrl}
        style={{
          width: "100vw",
          height: "100vh",
        }}>
          {
            coordinates.map((location) => {
              return <Marker
                latitude={location[1]}
                longitude={location[0]}
              />
            })
          }
      </Map>
    </>
  )
}

export default App
