import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

interface Props { onFamilyAdded: () => void }

export default function FamilyForm({ onFamilyAdded }: Props): React.ReactElement {
  const [nom, setNom] = useState<string>('');
  const [ville, setVille] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { error } = await supabase
      .from('familles')
      .insert([{ nom_famille: nom, ville_destination: ville, statut: 'Prospect' }]);

    if (error) alert(error.message);
    else {
      setNom('');
      setVille('');
      onFamilyAdded(); // Rafraîchit la liste automatiquement
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <input
        type="text"
        placeholder="Nom de famille"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Ville de destination (ex: Naharya)"
        value={ville}
        onChange={(e) => setVille(e.target.value)}
      />
      <button type="submit">Enregistrer la famille</button>
    </form>
  );
}
