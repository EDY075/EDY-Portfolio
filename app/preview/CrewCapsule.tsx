import './crew-capsule.css';

export function CrewCapsule() {
  return (
    <span className="lb-capsule" aria-hidden="true">
      <span className="lb-capsule-dock" />
      <svg className="lb-capsule-shell" viewBox="0 0 142 216" focusable="false">
        <g className="lb-capsule-thrust">
          <path fill="#a3cb24" d="M55 181H87Q81 194 71 213Q61 194 55 181Z" />
          <path fill="#efff9f" d="M63 181H79Q77 192 71 202Q65 192 63 181Z" />
        </g>
        <path
          fill="#282c25"
          stroke="#9b9f8c"
          d="M32 108L22 122Q16 131 15 144L12 161Q12 165 16 165L40 154M110 108L120 122Q126 131 127 144L130 161Q130 165 126 165L102 154"
        />
        <path
          fill="#e5e4d4"
          stroke="#fcfaf0"
          strokeLinejoin="round"
          d="M71 12C94 27 112 52 116 79L119 137Q120 158 102 173L91 182H51L40 173Q22 158 23 137L26 79C30 52 48 27 71 12Z"
        />
        <path
          fill="#b5b8a4"
          d="M71 12C94 27 112 52 116 79L119 137Q120 158 102 173L91 182H71V161Q102 158 105 138L104 80C101 52 88 28 71 12Z"
        />
        <path fill="#272b23" d="M42 56Q71 36 100 56L106 64Q71 53 36 64Z" />
        <path fill="#c5fb32" d="M56 53Q71 48 86 53L89 56Q71 53 53 56Z" />
        <path stroke="#666b5a" strokeLinecap="round" strokeWidth="2" d="M45 162H54M88 162H97" />
        <path fill="#252823" stroke="#8a8e7b" d="M51 173H91L85 186H57Z" />
        <path stroke="#c5fb32" strokeLinecap="round" strokeWidth="2" d="M64 179H78" />
      </svg>
      <span className="lb-capsule-window" />
    </span>
  );
}
