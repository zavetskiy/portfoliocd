export default function Loader({ isLoading }) {
  return (
    <div id="loader" className={isLoading ? '' : 'hidden'}>
      <div className="loader-glass">
        <div className="loader-orb" />
        <div className="loader-orb" />
        <div className="loader-orb" />
      </div>
      <p className="loader-text">Загрузка портфолио...</p>
    </div>
  );
}
