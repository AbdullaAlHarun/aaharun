import type { ReactNode } from "react";
import { layers, type LayerId } from "@/data/skills";

const pictures: Record<LayerId, ReactNode> = {
  business: (
    <div className="bars">
      <i style={{ height: "28%", opacity: 0.35 }} />
      <i style={{ height: "46%", opacity: 0.5 }} />
      <i style={{ height: "66%", opacity: 0.7 }} />
      <i style={{ height: "100%" }} />
    </div>
  ),
  interface: (
    <div className="screen">
      <i className="screen-image" />
      <i className="screen-title" />
      <i className="screen-line" />
      <span>Sign up</span>
    </div>
  ),
  api: (
    <div className="request">
      <small>Request</small>
      <span>Book a seat</span>
      <em>Answer</em>
      <span>201 Created</span>
    </div>
  ),
  database: (
    <div className="cells">
      {Array.from({ length: 20 }, (_, i) => (
        <i key={i} className={i < 4 ? "cell-head" : i > 11 && i < 16 ? "cell-new" : undefined} />
      ))}
    </div>
  ),
};

/** The 3D product stack. When one layer is active, the others fade and move away. */
export default function LayerStack({ active }: { active: LayerId | null }) {
  const activeIndex = layers.findIndex((layer) => layer.id === active);

  const stateOf = (index: number) => {
    if (activeIndex < 0 || index === activeIndex) return "";
    return index < activeIndex ? "is-above" : "is-below";
  };

  return (
    <div
      className="stack"
      role="img"
      aria-label="A digital product shown as four stacked layers: business, interface, API and database"
    >
      {/* The bottom layer is drawn first, so the layers above cover it. */}
      {layers
        .map((layer, index) => (
          <div key={layer.id} className={`layer layer-${layer.id}`}>
            <div className={`plate ${stateOf(index)}`}>
              {pictures[layer.id]}
              <b>{layer.name}</b>
            </div>
          </div>
        ))
        .reverse()}
    </div>
  );
}
