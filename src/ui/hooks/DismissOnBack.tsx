import { useEffect, useRef } from 'react';
import { useInRouterContext, useLocation, useNavigate } from 'react-router-dom';

let openLayers = 0;

type LayerState = { layer?: boolean } & Record<string, unknown>;

function Layer({ onDismiss }: { onDismiss: () => void }) {
  const navigate = useNavigate();
  const location = useLocation();
  const dismissRef = useRef(onDismiss);
  const layerKey = useRef<string | null>(null);
  const pushed = useRef(false);

  useEffect(() => {
    dismissRef.current = onDismiss;
  }, [onDismiss]);

  useEffect(() => {
    openLayers += 1;
    if (!pushed.current) {
      pushed.current = true;
      const state = (location.state ?? {}) as LayerState;
      navigate(`${location.pathname}${location.search}${location.hash}`, {
        state: { ...state, layer: true },
      });
    }
    return () => {
      openLayers -= 1;
      const current = (window.history.state as { key?: string } | null)?.key;
      if (layerKey.current !== null && current === layerKey.current) {
        layerKey.current = null;
        navigate(-1);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const isLayer = (location.state as LayerState | null)?.layer === true;
    if (isLayer && layerKey.current === null) {
      layerKey.current = location.key;
    } else if (layerKey.current !== null && location.key !== layerKey.current) {
      layerKey.current = null;
      dismissRef.current();
    }
  }, [location]);

  return null;
}

export function DismissOnBack({ onDismiss }: { onDismiss: () => void }) {
  const inRouter = useInRouterContext();
  return inRouter ? <Layer onDismiss={onDismiss} /> : null;
}

export function StrayLayerExit() {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if ((location.state as LayerState | null)?.layer === true && openLayers === 0) {
      navigate(-1);
    }
  }, [location, navigate]);
  return null;
}
