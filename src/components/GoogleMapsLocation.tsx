import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, RefreshCw } from 'lucide-react';
import type { ContactInfo } from '../types.ts';

interface GoogleMapsLocationProps {
  contact: ContactInfo;
}

interface ResolvedPlace {
  lat: number;
  lng: number;
  formattedAddress: string;
  displayName: string;
}

function MapViewportContent({ contact }: { contact: ContactInfo }) {
  const loadingStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const [placeData, setPlaceData] = useState<ResolvedPlace | null>(null);
  const [searching, setSearching] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const fetchedQueryRef = useRef<string | null>(null);
  const requestIdRef = useRef(0);

  const queryString = `${contact.address}, Pakistan`;

  const resolveLocation = useCallback(
    async (query: string) => {
      if (!placesLib) return;
      if (fetchedQueryRef.current === query) return;
      fetchedQueryRef.current = query;
      const reqId = ++requestIdRef.current;

      setSearching(true);
      setErrorMsg(null);

      try {
        const request = {
          textQuery: query,
          fields: ['displayName', 'location', 'formattedAddress'],
          region: 'pk',
          maxResultCount: 1,
          internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
        };
        const { places } = await placesLib.Place.searchByText(request);
        if (reqId !== requestIdRef.current) return;

        const first = places?.[0];
        if (first?.location) {
          setPlaceData({
            lat: first.location.lat(),
            lng: first.location.lng(),
            formattedAddress: first.formattedAddress || contact.address,
            displayName: contact.businessName,
          });
        } else {
          setErrorMsg('Location could not be resolved on the map.');
        }
      } catch (err: unknown) {
        if (reqId !== requestIdRef.current) return;
        const text = err instanceof Error ? err.message : String(err);
        if (
          text.includes('RESOURCE_EXHAUSTED') ||
          text.includes('OVER_QUERY_LIMIT') ||
          text.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setErrorMsg('Unable to load map coordinates right now.');
      } finally {
        if (reqId === requestIdRef.current) {
          setSearching(false);
        }
      }
    },
    [placesLib, contact.address, contact.businessName]
  );

  useEffect(() => {
    if (!placesLib) return;
    void resolveLocation(queryString);
  }, [placesLib, queryString, resolveLocation]);

  const handleRetry = () => {
    fetchedQueryRef.current = null;
    void resolveLocation(queryString);
  };

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${contact.businessName}, ${contact.address}`
  )}`;

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE ||
    errorMsg
  ) {
    return (
      <div className="h-[360px] sm:h-[420px] w-full rounded-xl bg-emerald-50 border border-emerald-900/15 flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="h-9 w-9 text-emerald-800 mb-3" aria-hidden="true" />
        <p className="font-display font-semibold text-emerald-950 text-base">
          {contact.businessName}
        </p>
        <p className="text-sm text-emerald-950/75 mt-1 max-w-md">{contact.address}</p>
        {errorMsg && <p className="text-xs text-emerald-900/65 mt-2">{errorMsg}</p>}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          {errorMsg && (
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-emerald-900/20 bg-white text-emerald-950 hover:bg-emerald-50 transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry Map</span>
            </button>
          )}
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-800 text-white hover:bg-emerald-900 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </div>
    );
  }

  if (!placeData || searching) {
    return (
      <div className="h-[360px] sm:h-[420px] w-full rounded-xl bg-emerald-950/5 border border-emerald-950/10 flex flex-col items-center justify-center p-6 text-center">
        <div className="h-8 w-8 rounded-full border-2 border-emerald-800 border-t-transparent animate-spin mb-3" />
        <p className="text-sm font-medium text-emerald-950/80">
          Loading interactive map for {contact.address}...
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[360px] sm:h-[420px] w-full rounded-xl overflow-hidden border border-emerald-950/15">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: placeData.lat, lng: placeData.lng }}
        defaultZoom={16}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={{ lat: placeData.lat, lng: placeData.lng }}
          title={contact.businessName}
          onClick={() => setInfoOpen(true)}
        >
          <Pin background="#166534" borderColor="#052e16" glyphColor="#ffffff" scale={1.15} />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={260}>
            <div className="p-1 text-emerald-950">
              <p className="font-semibold text-sm">{contact.businessName}</p>
              <p className="text-xs text-emerald-900/75 mt-1">{placeData.formattedAddress}</p>
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline mt-2"
              >
                <span>Open Directions</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function GoogleMapsLocation({ contact }: GoogleMapsLocationProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${contact.businessName}, ${contact.address}`
  )}`;

  if (!apiKey) {
    return (
      <div className="h-[360px] sm:h-[420px] w-full rounded-xl bg-emerald-50 border border-emerald-900/15 flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="h-9 w-9 text-emerald-800 mb-3" aria-hidden="true" />
        <p className="font-display font-semibold text-emerald-950 text-base">
          {contact.businessName}
        </p>
        <p className="text-sm text-emerald-950/75 mt-1">{contact.address}</p>
        <a
          href={directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-800 text-white hover:bg-emerald-900 transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View on Google Maps</span>
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['places', 'marker']}
      language="en"
      region="PK"
    >
      <MapViewportContent contact={contact} />
    </APIProvider>
  );
}
