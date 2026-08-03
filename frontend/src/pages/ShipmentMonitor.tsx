import { MapPin } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EmptyState, StatusBadge, StatusFilterGroup, Timeline } from '../components/common';
import { projectGeoPoint } from '../constants/mapProjection';
import { useShipmentStore } from '../stores/shipmentStore';
import { Shipment, TrackingEvent } from '../types';
import { SHIPMENT_STATUS_LABELS, TRANSPORT_MODE_LABELS, ShipmentStatus } from '../types/enums';
import { formatDateTime } from '../utils/date';
import { formatWeight } from '../utils/formatWeight';

type ShipmentFilter = ShipmentStatus | 'All';

function isShipmentStatus(value: string | null): value is ShipmentStatus {
  return value !== null && Object.values(ShipmentStatus).includes(value as ShipmentStatus);
}

export function ShipmentMonitor() {
  const shipments = useShipmentStore((state) => state.shipments);
  const trackingEvents = useShipmentStore((state) => state.trackingEvents);
  const [searchParams, setSearchParams] = useSearchParams();

  const statusParam = searchParams.get('status');
  const waybillParam = searchParams.get('waybill');
  const active: ShipmentFilter = isShipmentStatus(statusParam) ? statusParam : 'All';

  const filteredShipments = useMemo(
    () => (active === 'All' ? shipments : shipments.filter((shipment) => shipment.status === active)),
    [active, shipments],
  );

  const [selectedId, setSelectedId] = useState<string | undefined>(waybillParam ?? undefined);
  const rowRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const drillHandledRef = useRef<string | null>(null);

  useEffect(() => {
    if (!waybillParam || drillHandledRef.current === waybillParam) {
      return;
    }
    const targetInList = filteredShipments.some((shipment) => shipment.id === waybillParam);
    if (!targetInList) {
      return;
    }
    setSelectedId(waybillParam);
    drillHandledRef.current = waybillParam;
    const frame = requestAnimationFrame(() => {
      rowRefs.current.get(waybillParam)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    return () => cancelAnimationFrame(frame);
  }, [waybillParam, filteredShipments]);

  const selected = filteredShipments.find((shipment) => shipment.id === selectedId) ?? filteredShipments[0];
  const isDrillTarget = !!waybillParam && selected?.id === waybillParam;
  const selectedEvents = trackingEvents
    .filter((event) => event.shipmentId === selected?.id)
    .sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());

  const handleFilterChange = (value: ShipmentFilter) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'All') {
      next.delete('status');
    } else {
      next.set('status', value);
    }
    setSearchParams(next, { replace: true });
  };

  const handleSelectShipment = (id: string) => {
    setSelectedId(id);
    if (waybillParam) {
      const next = new URLSearchParams(searchParams);
      next.delete('waybill');
      setSearchParams(next, { replace: true });
      drillHandledRef.current = null;
    }
  };

  return (
    <div className="space-y-6" data-page="shipments">
      <header className="page-heading">
        <div>
          <p className="eyebrow">Shipment Monitor</p>
          <h1>运输监控</h1>
        </div>
        <p>按状态切换运单池，查看物流时间线和当前位置点。</p>
      </header>

      <StatusFilterGroup<ShipmentStatus>
        statuses={Object.values(ShipmentStatus)}
        labels={SHIPMENT_STATUS_LABELS}
        items={shipments}
        active={active}
        onChange={handleFilterChange}
      />

      <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <article className="panel overflow-hidden">
          <div className="table-head grid-cols-[1.1fr_0.8fr_0.7fr_0.8fr]">
            <span>运单</span>
            <span>方式</span>
            <span>状态</span>
            <span>ETA</span>
          </div>
          <div className="max-h-[640px] overflow-auto">
            {filteredShipments.length === 0 ? (
              <EmptyState title="没有匹配运单" description="切换状态筛选查看其他运输单。" />
            ) : (
              filteredShipments.map((shipment) => (
                <button
                  ref={(element) => {
                    if (element) {
                      rowRefs.current.set(shipment.id, element);
                    } else {
                      rowRefs.current.delete(shipment.id);
                    }
                  }}
                  className={`data-row grid-cols-[1.1fr_0.8fr_0.7fr_0.8fr] ${selected?.id === shipment.id ? 'is-selected' : ''}`}
                  key={shipment.id}
                  onClick={() => handleSelectShipment(shipment.id)}
                  type="button"
                >
                  <span>
                    <strong>{shipment.waybillNo}</strong>
                    <small>{shipment.cargoName} · {formatWeight(shipment.weightKg)}</small>
                  </span>
                  <span>{TRANSPORT_MODE_LABELS[shipment.mode]}</span>
                  <span><StatusBadge status={shipment.status} /></span>
                  <span>{formatDateTime(shipment.etaTime)}</span>
                </button>
              ))
            )}
          </div>
        </article>

        <ShipmentDetail shipment={selected} events={selectedEvents} highlight={isDrillTarget} />
      </section>
    </div>
  );
}

function ShipmentDetail({ shipment, events, highlight }: { shipment?: Shipment; events: TrackingEvent[]; highlight: boolean }) {
  if (!shipment) {
    return <EmptyState title="暂无运单" description="模拟数据加载后会展示运单详情。" />;
  }

  return (
    <aside className="panel p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted">{shipment.waybillNo}</p>
          <h2 className="mt-1 text-xl font-semibold text-strong">{shipment.cargoName}</h2>
        </div>
        <StatusBadge status={shipment.status} />
      </div>

      <div className="mt-5 grid gap-3 rounded-lg border border-line bg-panel-muted p-4 text-sm md:grid-cols-2">
        <p><span className="text-muted">承运人：</span>{shipment.carrier}</p>
        <p><span className="text-muted">运输方式：</span>{TRANSPORT_MODE_LABELS[shipment.mode]}</p>
        <p><span className="text-muted">体积：</span>{shipment.volumeM3} m³</p>
        <p><span className="text-muted">发货仓：</span>{shipment.originWarehouseId}</p>
      </div>

      <div className="mt-5 rounded-lg border border-line bg-map p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-strong">
          <MapPin className="h-4 w-4 text-accent" />
          当前位置
        </div>
        <div className="relative mt-4 h-44 overflow-hidden rounded-md border border-line map-grid">
          {highlight ? (
            <span
              className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full border-2 border-red-500/70 bg-red-500/20"
              style={projectGeoPoint(shipment.currentLocation)}
            />
          ) : null}
          <span
            className={`absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-red-600 shadow-lg ${
              highlight ? 'ring-4 ring-red-500/30' : ''
            }`}
            style={projectGeoPoint(shipment.currentLocation)}
          />
        </div>
        <p className="mt-3 text-xs text-muted">
          坐标 {shipment.currentLocation.lat}, {shipment.currentLocation.lng}
        </p>
      </div>

      <div className="mt-6">
        <h3 className="mb-4 font-semibold text-strong">物流时间线</h3>
        {events.length > 0 ? <Timeline events={events} /> : <EmptyState title="暂无节点" description="该运单尚未产生物流节点。" />}
      </div>
    </aside>
  );
}
