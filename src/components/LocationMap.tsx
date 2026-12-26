import {useState, useEffect, useRef, useCallback} from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMap,
  useMapsLibrary,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import {MapPin, ExternalLink} from 'lucide-react';
import {SCHOOL_CONFIG} from '../data/schoolConfig';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';
const SCHOOL_SEARCH_QUERY = `${SCHOOL_CONFIG.addressLine}, ${SCHOOL_CONFIG.neighborhood}, Curitiba, PR, Brasil`;
const GOOGLE_MAPS_EXTERNAL_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  SCHOOL_SEARCH_QUERY
)}`;

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  location: LatLngLiteral;
  displayName: string;
  formattedAddress: string;
}

function SchoolMapContent() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [isSearching, setIsSearching] = useState(true);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{key: string; promise: Promise<void>} | null>(null);

  useEffect(() => {
    if (status === APILoadingStatus.AUTH_FAILURE || status === APILoadingStatus.FAILED) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      setLookupError('Não foi possível carregar o mapa interativo no momento.');
      setIsSearching(false);
    }
  }, [status]);

  useEffect(() => {
    if (!map || !placesLib) return;
    if (lastFetchedKeyRef.current === SCHOOL_SEARCH_QUERY) return;

    let cancelled = false;

    const runSearch = async () => {
      if (inFlightRef.current && inFlightRef.current.key === SCHOOL_SEARCH_QUERY) {
        await inFlightRef.current.promise;
        return;
      }

      setIsSearching(true);
      setLookupError(null);

      const promise = (async () => {
        try {
          const {places} = await placesLib.Place.searchByText({
            textQuery: SCHOOL_SEARCH_QUERY,
            fields: ['displayName', 'formattedAddress', 'location'],
            language: 'pt-BR',
            region: 'br',
            maxResultCount: 1,
          });

          if (cancelled) return;
          lastFetchedKeyRef.current = SCHOOL_SEARCH_QUERY;

          const first = places?.[0];
          if (first?.location) {
            const coords: LatLngLiteral = {
              lat: first.location.lat(),
              lng: first.location.lng(),
            };
            setResolvedPlace({
              location: coords,
              displayName: SCHOOL_CONFIG.name,
              formattedAddress: first.formattedAddress ?? SCHOOL_CONFIG.fullAddress,
            });
            map.setCenter(coords);
            map.setZoom(16);
          } else {
            setLookupError('Endereço não localizado automaticamente no mapa.');
          }
        } catch (err: unknown) {
          if (cancelled) return;
          lastFetchedKeyRef.current = SCHOOL_SEARCH_QUERY;
          const msg = err instanceof Error ? err.message : String(err);
          if (
            msg.includes('RESOURCE_EXHAUSTED') ||
            msg.includes('OVER_QUERY_LIMIT') ||
            msg.includes('429')
          ) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          setLookupError('Mapa interativo indisponível no momento.');
        } finally {
          if (!cancelled) {
            setIsSearching(false);
          }
          inFlightRef.current = null;
        }
      })();

      inFlightRef.current = {key: SCHOOL_SEARCH_QUERY, promise};
      await promise;
    };

    void runSearch();

    return () => {
      cancelled = true;
    };
  }, [map, placesLib]);

  const handleCloseInfo = useCallback(() => setInfoOpen(false), []);

  return (
    <>
      {resolvedPlace && (
        <AdvancedMarker
          ref={markerRef}
          position={resolvedPlace.location}
          title={SCHOOL_CONFIG.name}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#DC2626"
            borderColor="#7F1D1D"
            glyphColor="#FFFFFF"
            scale={1.2}
          />
        </AdvancedMarker>
      )}

      {resolvedPlace && infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={handleCloseInfo} maxWidth={260}>
          <div className="text-zinc-900 p-1">
            <p className="font-bold text-sm text-zinc-950 mb-1">{resolvedPlace.displayName}</p>
            <p className="text-xs text-zinc-700 leading-snug mb-2">
              {resolvedPlace.formattedAddress}
            </p>
            <a
              href={GOOGLE_MAPS_EXTERNAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
            >
              <span>Como chegar no Google Maps</span>
            </a>
          </div>
        </InfoWindow>
      )}

      {(isSearching || lookupError) && !resolvedPlace && (
        <div className="absolute inset-0 z-10 bg-[#121216]/90 flex flex-col items-center justify-center p-6 text-center">
          <MapPin className="w-7 h-7 text-red-500 mb-3" aria-hidden="true" />
          <p className="text-sm font-medium text-white mb-1">
            {lookupError ?? 'Localizando a Escola de Música YTSEJAM no mapa...'}
          </p>
          <p className="text-xs text-zinc-400 mb-4">{SCHOOL_CONFIG.fullAddress}</p>
          <a
            href={GOOGLE_MAPS_EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            <span>Abrir no Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </>
  );
}

export function LocationMap() {
  if (!MAPS_API_KEY) {
    return (
      <div className="relative w-full h-[340px] sm:h-[380px] rounded-xl border border-zinc-800 bg-[#121216] flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-8 h-8 text-red-500 mb-3" aria-hidden="true" />
        <p className="font-display text-2xl font-bold uppercase text-white mb-1">
          {SCHOOL_CONFIG.name}
        </p>
        <p className="text-sm text-zinc-300 mb-5">{SCHOOL_CONFIG.fullAddress}</p>
        <a
          href={GOOGLE_MAPS_EXTERNAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider transition-colors"
        >
          <span>Ver localização no Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[340px] sm:h-[380px] rounded-xl overflow-hidden border border-zinc-800 bg-[#121216]">
      <APIProvider apiKey={MAPS_API_KEY} language="pt-BR" region="BR" libraries={['places', 'marker']}>
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={{lat: 0, lng: 0}}
          defaultZoom={2}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{width: '100%', height: '100%'}}
        >
          <SchoolMapContent />
        </GoogleMap>
      </APIProvider>
    </div>
  );
}
