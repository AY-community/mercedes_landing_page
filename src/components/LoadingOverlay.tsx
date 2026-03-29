import MercedesLogoPNG from "../assets/mercedes2.png";

interface Props {
  progress: number;
}

export default function LoadingOverlay({ progress }: Props) {
  return (
    <div className="hero-loading">
      <div className="hero-loading__inner">
        <img src={MercedesLogoPNG} alt="Mercedes-Benz" className="hero-loading__logo" />
        <div className="hero-loading__bar-track">
          <div className="hero-loading__bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="hero-loading__pct">{progress}%</span>
      </div>
    </div>
  );
}