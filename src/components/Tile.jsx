export default function Tile({ letter = '', status = '' }) {
  const classes = ['tile', letter && !status ? 'filled' : '', status].filter(Boolean).join(' ');
  return <div className={classes}>{letter}</div>;
}
