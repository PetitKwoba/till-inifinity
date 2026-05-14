import { BadgeCheck, Pencil, ShieldCheck } from 'lucide-react';
import { TagRow } from '../components/ProfileCard.jsx';

export function ProfileScreen({ user, onEdit, onSetup, onSafety }) {
  return (
    <>
      <div className="profile-hero"><img src={user.avatar} alt="Your profile" /><div className="completion-ring"><span>{user.completion}%</span></div></div>
      <div className="profile-card-block"><div><h3>{user.name}, {user.age}</h3><p>{user.city}</p></div><button className="small-btn" onClick={onEdit}><Pencil /> Edit</button></div>
      <div className="profile-sections">
        <article><h4>Verification</h4><p><BadgeCheck /> {user.verified ? 'Verified profile and faith details' : 'Verification pending'}</p><button className="list-btn" onClick={onSetup}>Review setup</button></article>
        <article><h4>Profile prompt</h4><p>{user.prompt}</p></article>
        <article><h4>Faith details</h4><p>{user.faith.mission}</p><p>{user.faith.calling}</p><p>Temple recommend: {user.faith.templeRecommend}</p></article>
        <article><h4>Standards</h4><TagRow items={user.standards} /></article>
        <article><h4>Safety</h4><button className="list-btn" onClick={onSafety}><ShieldCheck /> Review safety center</button></article>
      </div>
    </>
  );
}
