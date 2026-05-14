import { Check, CreditCard, EyeOff, Heart, MapPin, MessageSquarePlus, RotateCcw, SlidersHorizontal, Zap } from 'lucide-react';
import { premiumPerks } from '../data/mockData.js';

const icons = [Heart, SlidersHorizontal, Heart, Zap, MessageSquarePlus, EyeOff, RotateCcw, MapPin];

export function PremiumScreen({ onActivate }) {
  return (
    <>
      <div className="premium-hero"><p className="eyebrow">Infinity Plus</p><h3>Flexible plans for intentional dating.</h3><p className="premium-price">Starter, Day Pass, Weekly Plus, Monthly, Max, and Yearly plans</p><button className="primary-btn compact" onClick={onActivate}><CreditCard /> Activate Infinity Plus</button></div>
      <div className="tool-list">{premiumPerks.map((perk, index) => { const Icon = icons[index] || Check; return <article key={perk}><Icon /><div><strong>{perk}</strong><p>Available through Infinity Plus plans in this prototype.</p></div></article>; })}</div>
    </>
  );
}
