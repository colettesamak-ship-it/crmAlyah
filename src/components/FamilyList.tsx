import React from 'react';

interface Famille {
  id: number;
  nom_famille: string;
  ville_destination?: string | null;
  statut?: string | null;
}

interface Props { familles: Famille[] }

export default function FamilyList({ familles }: Props): React.ReactElement {
  return (
    <div className="list-container">
      {familles.map(f => (
        <div key={f.id} className="family-card">
          <h3>{f.nom_famille}</h3>
          <p>📍 Destination : {f.ville_destination || 'À définir'}</p>
          <span className="badge">{f.statut}</span>
        </div>
      ))}
    </div>
  );
}
