const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

export default function Keyboard({ keyStatuses, onKey }) {
  const renderKey = (k, label = k, wide = false) => (
    <button
      key={k}
      className={`key ${wide ? 'wide' : ''} ${keyStatuses[k] || ''}`}
      onClick={(e) => { onKey(k); e.currentTarget.blur(); }}
    >
      {label}
    </button>
  );
  return (
    <div className="keyboard">
      {ROWS.map((row, r) => (
        <div className="kb-row" key={row}>
          {r === 2 && renderKey('ENTER', 'Enter', true)}
          {row.split('').map((l) => renderKey(l))}
          {r === 2 && renderKey('BACKSPACE', '⌫', true)}
        </div>
      ))}
    </div>
  );
}
