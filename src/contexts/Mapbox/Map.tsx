import { MapOptions } from "maplibre-gl";
import { useCallback, useContext } from "react";
import MapboxContext from "./context";
import { useDidUpdateEffect } from "hooks";

type MapProps = React.HTMLAttributes<HTMLDivElement> &
  React.PropsWithChildren<{
    options: Omit<MapOptions, "container">;
  }>;

const Map = ({ children, options, ...containerProps }: MapProps) => {
  const { map, registerMap } = useContext(MapboxContext);

  const containerRef = useCallback((node: HTMLDivElement) => {
    if (!node) return;
    registerMap({
      container: node,
      options,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useDidUpdateEffect(() => {
    if (!map || !options.style) return;
    map.setStyle(options.style, {
      transformStyle: (previous, next) => {
        if (!previous) return next;

        // MapPath adds its GeoJSON overlays at runtime, outside the base theme.
        const sources = Object.fromEntries(
          Object.entries(previous.sources).filter(([, source]) => source.type === "geojson")
        );
        const layers = previous.layers.filter(
          (layer) => "source" in layer && layer.source in sources
        );
        return {
          ...next,
          sources: { ...next.sources, ...sources },
          layers: [...next.layers, ...layers],
        };
      },
    });
  }, [options.style]);

  return (
    <div ref={containerRef} {...containerProps}>
      {map && children}
    </div>
  );
};

export default Map;
