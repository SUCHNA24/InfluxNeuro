import { useState } from 'react';
import { Brain, ExternalLink, Maximize2, Minimize2 } from 'lucide-react';
import './BrainExplorer3D.css';

export function BrainExplorer3D() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="be3d-card" aria-labelledby="be3d-title">
      <div className="be3d-header">
        <div className="be3d-title-group">
          <div className="be3d-icon" aria-hidden="true">
            <Brain size={18} />
          </div>
          <div>
            <h2 id="be3d-title">Inside Your Brain — 3D Explorer</h2>
            <p className="be3d-sub">
              Drag to rotate, scroll to zoom, and switch views between Brain, Neuron, Memory,
              Productive, and Harmful habits.
            </p>
          </div>
        </div>

        <div className="be3d-actions">
          <button
            type="button"
            className="be3d-btn"
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? (
              <>
                <Minimize2 size={14} aria-hidden="true" />
                <span>Compact</span>
              </>
            ) : (
              <>
                <Maximize2 size={14} aria-hidden="true" />
                <span>Expand</span>
              </>
            )}
          </button>

          <a
            href="/brain-3d.html"
            target="_blank"
            rel="noreferrer"
            className="be3d-btn"
          >
            <ExternalLink size={14} aria-hidden="true" />
            <span>Full View</span>
          </a>
        </div>
      </div>

      <div className={`be3d-frame-wrap ${expanded ? 'is-expanded' : ''}`}>
        <iframe
          src="/brain-3d.html"
          title="Inside Your Brain 3D Interactive Explorer"
          className="be3d-iframe"
          loading="lazy"
        />
      </div>

      <p className="be3d-disclaimer">
        Task-specific practice performance and educational visualization — not a clinical or
        diagnostic assessment.
      </p>
    </section>
  );
}
