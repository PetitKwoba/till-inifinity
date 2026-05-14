import { Ban, Flag, ShieldCheck } from 'lucide-react';
import { safetyTips } from '../data/mockData.js';

export function SafetyScreen({ onToast }) {
  return (
    <>
      <div className="panel"><div className="panel-icon"><ShieldCheck /></div><div><h4>Safety center</h4><p>Use these tools whenever a profile feels unsafe, fake, or disrespectful.</p></div></div>
      <div className="safety-actions"><button className="list-btn" onClick={() => onToast('Report flow opened.') }><Flag /> Report profile</button><button className="list-btn" onClick={() => onToast('Block flow opened.') }><Ban /> Block user</button></div>
      <div className="numbered-list">{safetyTips.map((tip, index) => <article key={tip}><span>{index + 1}</span><p>{tip}</p></article>)}</div>
    </>
  );
}
