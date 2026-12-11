import { useEffect, useState } from "react";

const TARGET_YEAR = 2026;
const TARGET_MONTH_INDEX = 11; // Diciembre (0-indexed)
const TARGET_DAY = 16;
const RELEASE_URL =
  "https://open.spotify.com/intl-es/artist/72uTXCtp7vhZkvYdnoYu6I?si=p3qCGJ0ZSDKy9tpwIzlHaQ";

interface TimeRemaining {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

interface CountdownProps {
  isReady: boolean;
}

function padTwoDigits(value: number): string {
  return String(value).padStart(2, "0");
}

function getLocalTargetTimestamp(): number {
  return new Date(
    TARGET_YEAR,
    TARGET_MONTH_INDEX,
    TARGET_DAY,
    0,
    0,
    0,
    0
  ).getTime();
}

function splitRemainingMs(remainingMs: number): TimeRemaining {
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: padTwoDigits(days),
    hours: padTwoDigits(hours),
    minutes: padTwoDigits(minutes),
    seconds: padTwoDigits(seconds),
  };
}

const PLACEHOLDER_TIME: TimeRemaining = {
  days: "00",
  hours: "00",
  minutes: "00",
  seconds: "00",
};

export function Countdown({ isReady }: CountdownProps) {
  const [remainingMs, setRemainingMs] = useState<number | null>(null);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    const targetTimestamp = getLocalTargetTimestamp();
    let timeoutId: number | undefined;

    const syncClock = () => {
      const diff = Math.max(0, targetTimestamp - Date.now());
      setRemainingMs(diff);

      if (diff <= 0) {
        return;
      }

      const msUntilNextSecond = diff % 1000 || 1000;
      timeoutId = window.setTimeout(syncClock, msUntilNextSecond + 16);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        window.clearTimeout(timeoutId);
        syncClock();
      }
    };

    syncClock();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isReady]);

  const isVisible = isReady && remainingMs !== null;
  const isFinished = isVisible && remainingMs === 0;
  const time = isVisible ? splitRemainingMs(remainingMs) : PLACEHOLDER_TIME;

  return (
    <section
      className={`countdown-stage${isVisible ? " is-visible" : ""}`}
      aria-label="Cuenta regresiva"
    >
      <div className="countdown-frame">
        {isFinished ? (
          <a
            className="countdown-release-link"
            href={RELEASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-live="polite"
          >
            <span className="countdown-release-eyebrow">Escuchá</span>
            <span className="countdown-release-title">Correr con tijeras</span>
          </a>
        ) : (
          <div
            className="countdown-clock"
            role="timer"
            aria-live="off"
            aria-hidden={!isVisible}
          >
            <div className="countdown-row">
              <span className="countdown-value">{time.days}</span>
              <span className="countdown-label">días</span>
            </div>

            <div className="countdown-row">
              <span className="countdown-value">{time.hours}</span>
              <span className="countdown-label">horas</span>
            </div>

            <div className="countdown-row">
              <span className="countdown-value">{time.minutes}</span>
              <span className="countdown-label">minutos</span>
            </div>

            <div className="countdown-row">
              <span className="countdown-value">{time.seconds}</span>
              <span className="countdown-label">segundos</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
