import './home-entry.css';

export function HomeEntry() {
  return (
    <output className="eg-entry-wipe" aria-label="Carregando portfólio">
      <span className="eg-entry-stamp" aria-hidden="true">
        <span className="eg-entry-frame">
          <span className="eg-entry-mark">
            <span>E</span>
            <span>G</span>
          </span>
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="eg-entry-label">
          Carregando
          <span className="eg-entry-dots">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </span>
      </span>
    </output>
  );
}
