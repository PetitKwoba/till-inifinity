import { communityStandards } from '../data/mockData.js';

export function CommunityScreen() {
  return <div className="numbered-list standards">{communityStandards.map((standard, index) => <article key={standard}><span>{index + 1}</span><p>{standard}</p></article>)}</div>;
}
