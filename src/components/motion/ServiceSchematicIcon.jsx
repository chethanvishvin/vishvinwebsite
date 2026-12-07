import './motion.css';

const VARIANT_ALIASES = {
  'meter-installation': 'ami',
  'meter-replacement-software': 'amr',
  wfms: 'vms',
  ami: 'ami',
  amr: 'amr',
  vms: 'vms',
  drone: 'drone',
  'smart-pole': 'smart-pole',
  'smart-poles': 'smart-pole',
  'soc-noc': 'smart-pole',
  'zero-trust': 'smart-pole',
  'rna-software': 'smart-pole',
  'it-infra': 'it-infra',
  'digital-library': 'digital-library',
  'ai-ml-software': 'it-infra',
  ccps: 'it-infra',
};

/**
 * Minimalist animated technical schematic SVG icons (strokeWidth 1.5).
 * Covers AMI/AMR/VMS metering, Drone inspection radar, Smart-pole/IoT telemetry,
 * and IT infrastructure/Digital Library matrix nodes.
 */
export default function ServiceSchematicIcon({
  variant = 'it-infra',
  size = 20,
  color = 'currentColor',
  className = '',
}) {
  const kind = VARIANT_ALIASES[variant] || 'it-infra';

  return (
    <span
      className={`schematic-icon ${className}`.trim()}
      style={{ width: size, height: size, color }}
      aria-hidden="true"
    >
      {kind === 'ami' || kind === 'amr' || kind === 'vms' ? (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="3" strokeOpacity="0.45" />
          <path d="M5.5 13h3l2-4.5 3 7 2-4.5h3" className="schematic-pulse" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="var(--accent-cyan)" stroke="none" className="schematic-beacon" />
        </svg>
      ) : kind === 'drone' ? (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8.5" strokeOpacity="0.4" strokeDasharray="3 3" />
          <circle cx="12" cy="12" r="4" strokeOpacity="0.7" />
          <path d="M12 12L17.5 6.5" className="schematic-sweep" />
          <circle cx="12" cy="12" r="1.4" fill="var(--accent-cyan)" stroke="none" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2" strokeOpacity="0.55" />
        </svg>
      ) : kind === 'smart-pole' ? (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21V9" />
          <path d="M8.5 21h7" strokeOpacity="0.6" />
          <circle cx="12" cy="7" r="1.6" fill="var(--accent-cyan)" stroke="none" className="schematic-beacon" />
          <path d="M8.2 9.8a5.4 5.4 0 0 1 7.6 0" className="schematic-beacon" />
          <path d="M5.4 7a9.3 9.3 0 0 1 13.2 0" strokeOpacity="0.5" className="schematic-beacon" />
        </svg>
      ) : (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="7" height="7" rx="1.5" />
          <rect x="14" y="4" width="7" height="7" rx="1.5" strokeOpacity="0.7" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" strokeOpacity="0.7" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
          <path d="M10 7.5h4M10 17.5h4M6.5 11v3M17.5 11v3" strokeOpacity="0.55" />
          <circle cx="17.5" cy="17.5" r="1.1" fill="var(--accent-cyan)" stroke="none" className="schematic-beacon" />
        </svg>
      )}
    </span>
  );
}
