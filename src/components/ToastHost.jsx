import { useFlow } from '../flow/FlowContext.jsx';
import { tr } from '../lib/i18n.js';

export default function ToastHost() {
  const { toasts } = useFlow();
  if (!toasts.length) return null;
  return (
    <div className="toast-host" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast-item">
          {tr(t.text)}
        </div>
      ))}
    </div>
  );
}
