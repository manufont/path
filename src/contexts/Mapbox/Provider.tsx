import React, { useCallback, useState, useEffect } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import { EnhancedMap, MapState } from "./types";
import MapboxContext from "./context";
import enhanceMap from "./enhanceMap";

// Vite pre-bundling breaks maplibre's default worker URL, so set it explicitly
maplibregl.setWorkerUrl(workerUrl);

export const MapboxProvider = ({ children }: React.PropsWithChildren) => {
  const [mapState, setMapState] = useState<MapState | null>(null);
  const [map, setMap] = useState<EnhancedMap | null>(null);

  const registerMap = useCallback(
    (newMapState: MapState) => {
      if (!mapState) {
        setMapState(newMapState);
        return;
      }
      const savedContainer = mapState.container;
      const { container } = newMapState;
      if (savedContainer === container) return;
      const parentNode = container.parentNode;
      if (parentNode) {
        parentNode.removeChild(container);
        parentNode.appendChild(savedContainer);
      }
      if (map) {
        map.resize();
      }
    },
    [map, mapState]
  );

  useEffect(() => {
    if (mapState === null) return;
    const { container, options } = mapState;
    const mapboxMap = new maplibregl.Map({
      ...options,
      container,
    });
    // The style references icons but has no sprite; resolve each missing one with an empty image
    // (this silences maplibre's "could not be loaded" warnings and matches the old rendering)
    mapboxMap.setMissingStyleImageResolver((id) => {
      if (!mapboxMap.hasImage(id)) {
        mapboxMap.addImage(id, { width: 1, height: 1, data: new Uint8Array(4) });
      }
    });
    const onMapLoad = () => setMap(enhanceMap(mapboxMap));
    mapboxMap.on("load", onMapLoad);
    return () => {
      mapboxMap.off("load", onMapLoad);
    };
  }, [mapState]);

  return <MapboxContext.Provider value={{ map, registerMap }}>{children}</MapboxContext.Provider>;
};

export default MapboxProvider;
