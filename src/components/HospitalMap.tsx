import { useState, useCallback, useEffect } from 'react';
import {
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { ExternalLink, LocateFixed, Phone, MapPin } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

type MapLayer = 'satellite' | 'hybrid' | 'roadmap';

interface HospitalMapProps {
  heightClass?: string;
  initialZoom?: number;
  showLayerControls?: boolean;
  interactive?: boolean;
  quotaExceeded?: boolean;
  apiKeyPresent?: boolean;
}

function MapController({
  mapTypeId,
  recenterNonce,
  zoom,
}: {
  mapTypeId: MapLayer;
  recenterNonce: number;
  zoom: number;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.setMapTypeId(mapTypeId);
  }, [map, mapTypeId]);

  useEffect(() => {
    if (!map || recenterNonce === 0) return;
    map.panTo(HOSPITAL_INFO.coordinates);
    map.setZoom(zoom);
  }, [map, recenterNonce, zoom]);

  return null;
}

function MapFallback({
  reason,
  heightClass,
}: {
  reason: string;
  heightClass: string;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#111b24] px-6 text-center ${heightClass}`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
        <MapPin className="h-5 w-5 text-[#0F5C66] dark:text-[#4AB3BF]" />
      </div>
      <h4 className="mt-4 font-serif text-lg font-medium text-slate-900 dark:text-slate-100">
        Sri Sai Hospital - Giridih
      </h4>
      <p className="mt-1.5 max-w-sm text-sm text-slate-600 dark:text-slate-300">
        {HOSPITAL_INFO.address}
      </p>
      <p className="mt-1 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
        {HOSPITAL_INFO.coordinates.lat}, {HOSPITAL_INFO.coordinates.lng}
      </p>
      <p className="mt-3 max-w-sm text-xs text-slate-500 dark:text-slate-400">
        {reason}
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <a
          href={HOSPITAL_INFO.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C66] px-4 py-2 text-xs font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors whitespace-nowrap"
        >
          Open Google Maps Directions
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a
          href={HOSPITAL_INFO.phoneHref}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
        >
          <Phone className="h-3.5 w-3.5" />
          Call {HOSPITAL_INFO.phoneDisplay}
        </a>
      </div>
    </div>
  );
}

export function HospitalMap({
  heightClass = 'h-[420px]',
  initialZoom = 15,
  showLayerControls = true,
  interactive = true,
  quotaExceeded = false,
  apiKeyPresent = true,
}: HospitalMapProps) {
  const [mapTypeId, setMapTypeId] = useState<MapLayer>('satellite');
  const [infoOpen, setInfoOpen] = useState(true);
  const [recenterNonce, setRecenterNonce] = useState(0);
  const [markerRef, marker] = useAdvancedMarkerRef();
  const status = useApiLoadingStatus();

  const handleRecenter = useCallback(() => {
    setRecenterNonce((n) => n + 1);
    setInfoOpen(true);
  }, []);

  if (!apiKeyPresent) {
    return (
      <MapFallback
        heightClass={heightClass}
        reason="Interactive satellite view requires a Google Maps API key. Use the direct links below to navigate."
      />
    );
  }

  if (
    quotaExceeded ||
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <MapFallback
        heightClass={heightClass}
        reason="Interactive map preview is temporarily unavailable. Please open Google Maps directly for turn-by-turn navigation."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] theme-surface">
      {showLayerControls && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-2.5 bg-slate-50/70 dark:bg-[#0F1821]">
          <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 p-1">
            {(['satellite', 'hybrid', 'roadmap'] as MapLayer[]).map((layer) => (
              <button
                key={layer}
                type="button"
                onClick={() => setMapTypeId(layer)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mapTypeId === layer
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-[#192734] dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {layer === 'satellite'
                  ? 'Satellite'
                  : layer === 'hybrid'
                  ? 'Hybrid Labels'
                  : 'Street Map'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRecenter}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#16222E] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LocateFixed className="h-3.5 w-3.5 text-[#0F5C66] dark:text-[#4AB3BF]" />
              Recenter
            </button>
            <a
              href={HOSPITAL_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C66] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors whitespace-nowrap shrink-0"
            >
              Directions
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}

      <div className={`relative w-full ${heightClass}`}>
        <GoogleMap
          mapId="DEMO_MAP_ID"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          defaultCenter={HOSPITAL_INFO.coordinates}
          defaultZoom={initialZoom}
          defaultMapTypeId="satellite"
          gestureHandling={interactive ? 'cooperative' : 'none'}
          disableDefaultUI={!interactive}
          mapTypeControl={false}
          streetViewControl={interactive}
          fullscreenControl={interactive}
          zoomControl={interactive}
          style={{ width: '100%', height: '100%' }}
        >
          <MapController
            mapTypeId={mapTypeId}
            recenterNonce={recenterNonce}
            zoom={initialZoom}
          />
          <AdvancedMarker
            ref={markerRef}
            position={HOSPITAL_INFO.coordinates}
            title={HOSPITAL_INFO.name}
            onClick={() => setInfoOpen(true)}
          >
            <Pin
              background="#0F5C66"
              borderColor="#FFFFFF"
              glyphColor="#FFFFFF"
              scale={1.15}
            />
          </AdvancedMarker>
          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 text-slate-900 dark:text-slate-100">
                <p className="font-serif text-sm font-semibold leading-tight">
                  {HOSPITAL_INFO.name}
                </p>
                <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-300">
                  {HOSPITAL_INFO.address}
                </p>
                <p className="mt-1.5 text-[11px] font-medium text-[#0F5C66] dark:text-[#4AB3BF]">
                  Open 24 hours · {HOSPITAL_INFO.phoneDisplay}
                </p>
                <a
                  href={HOSPITAL_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold underline text-slate-800 dark:text-slate-200 hover:text-[#0F5C66] dark:hover:text-[#4AB3BF]"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
    </div>
  );
}
