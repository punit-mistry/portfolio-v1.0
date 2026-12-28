import { useEffect, useState } from 'react';

/** Sent once the visitor allows motion access, so the hero can start listening. */
export const TILT_EVENT = 'pm:tilt-allowed';

type AskFirst = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<'granted' | 'denied'> };
const mustAsk = () =>
  typeof DeviceOrientationEvent !== 'undefined'
  && typeof (DeviceOrientationEvent as AskFirst).requestPermission === 'function'
  && matchMedia('(pointer: coarse)').matches;

/**
 * iPhone and iPad only share the gyroscope after a tap and a system prompt.
 * Android browsers send readings without asking, so the button waits a second
 * and only appears if none have arrived.
 */
export function TiltButton() {
  const [needed, setNeeded] = useState(false);
  const [answer, setAnswer] = useState<'granted' | 'denied' | null>(null);
  useEffect(() => {
    if (!mustAsk()) return;
    const timer = setTimeout(() => setNeeded(true), 1000);
    const onReading = (e: DeviceOrientationEvent) => {
      if (e.gamma == null) return;
      clearTimeout(timer);
      setNeeded(false);
      removeEventListener('deviceorientation', onReading);
    };
    addEventListener('deviceorientation', onReading);
    return () => { clearTimeout(timer); removeEventListener('deviceorientation', onReading); };
  }, []);
  if (!needed || answer === 'granted') return null;
  if (answer === 'denied') return <p className="tilt-note" role="status">Motion access is off, so the mark stays still.</p>;
  const ask = async () => {
    try {
      const result = await (DeviceOrientationEvent as AskFirst).requestPermission!();
      if (result === 'granted') dispatchEvent(new Event(TILT_EVENT));
      setAnswer(result);
    } catch {
      setAnswer('denied');
    }
  };
  return <button type="button" className="tilt-btn" onClick={ask}>Tilt to move the mark</button>;
}
