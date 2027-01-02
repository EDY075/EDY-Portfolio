import './crew-capsule.css';

export function CrewCapsule() {
  return (
    <span className="lb-capsule" aria-hidden="true">
      <span className="lb-capsule-thrust" />
      <span className="lb-capsule-nose" />
      <span className="lb-capsule-fin lb-capsule-fin-left" />
      <span className="lb-capsule-fin lb-capsule-fin-right" />
      <span className="lb-capsule-body">
        <span className="lb-capsule-window" />
      </span>
    </span>
  );
}
