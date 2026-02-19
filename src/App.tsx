import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

interface Adulte {
  prenom: string; tel: string; indicatif: string; email: string; hebreu: string; prof: string;
}

function App() {
  const [familles, setFamilles] = useState<any[]>([]);
  const [idEnModification, setIdEnModification] = useState<number | null>(null);
  const [recherche, setRecherche] = useState('');
  const [statut, setStatut] = useState('Nouveau');
  const [nomFamille, setNomFamille] = useState('');
  const [logement, setLogement] = useState('');
  const [nbEnfants, setNbEnfants] = useState(0);
  const [agesEnfants, setAgesEnfants] = useState('');
  const [notes, setNotes] = useState('');
  const [lienNotion, setLienNotion] = useState('');
  const [adultes, setAdultes] = useState<Adulte[]>([{ prenom: '', tel: '', indicatif: '972', email: '', hebreu: 'Débutant', prof: 'Recherche emploi' }]);

  useEffect(() => { fetchFamilles(); }, []);

  async function fetchFamilles() {
    const { data } = await supabase.from('familles').select('*').order('created_at', { ascending: false });
    if (data) setFamilles(data);
  }

  const handleEnregistrer = async (e: React.FormEvent) => {
    e.preventDefault();
    const dossier = { nom: nomFamille, statut, logement, nb_enfants: nbEnfants, ages_enfants: agesEnfants, autres_adultes: notes, data_adultes: adultes, lien_notion: lienNotion };
    const { error } = idEnModification ? await supabase.from('familles').update(dossier).eq('id', idEnModification) : await supabase.from('familles').insert([dossier]);
    if (!error) { alert("✅ Enregistré !"); annuler(); fetchFamilles(); }
  };

  const annuler = () => {
    setIdEnModification(null); setNomFamille(''); setStatut('Nouveau'); setLogement(''); setNbEnfants(0); setAgesEnfants(''); setNotes(''); setLienNotion('');
    setAdultes([{ prenom: '', tel: '', indicatif: '972', email: '', hebreu: 'Débutant', prof: 'Recherche emploi' }]);
  };

  const chargerDossier = (f: any) => {
    setIdEnModification(f.id); setNomFamille(f.nom); setStatut(f.statut); setLogement(f.logement || ''); setNbEnfants(f.nb_enfants || 0); setAgesEnfants(f.ages_enfants || ''); setNotes(f.autres_adultes || ''); setLienNotion(f.lien_notion || '');
    setAdultes(f.data_adultes || []); window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ color: '#2b6cb0' }}>🇮🇱 CRM Alyah Connect</h1>
        <input placeholder="🔍 Chercher..." style={s.search} onChange={e => setRecherche(e.target.value)} />
      </div>

      <form onSubmit={handleEnregistrer} style={s.form}>
        <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
          <select style={s.input} value={statut} onChange={e => setStatut(e.target.value)}>
            <option value="Nouveau">🔵 Nouveau</option>
            <option value="En cours">🟠 En cours</option>
            <option value="Terminé">🟢 Terminé</option>
          </select>
          <input style={{...s.input, flex: 2}} placeholder="NOM DE FAMILLE" value={nomFamille} onChange={e => setNomFamille(e.target.value)} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px' }}>
          {adultes.map((a, i) => (
            <div key={i} style={s.adultCard}>
              <input style={s.input} placeholder="Prénom" value={a.prenom} onChange={e => { const n = [...adultes]; n[i].prenom = e.target.value; setAdultes(n); }} />
              <div style={{ display: 'flex', gap: '5px' }}>
                <input style={{...s.input, width: '70px'}} value={a.indicatif} onChange={e => { const n = [...adultes]; n[i].indicatif = e.target.value; setAdultes(n); }} />
                <input style={s.input} placeholder="Tel" value={a.tel} onChange={e => { const n = [...adultes]; n[i].tel = e.target.value; setAdultes(n); }} />
              </div>
              <input style={s.input} placeholder="Job" value={a.prof} onChange={e => { const n = [...adultes]; n[i].prof = e.target.value; setAdultes(n); }} />
            </div>
          ))}
          {adultes.length < 5 && <button type="button" onClick={() => setAdultes([...adultes, { prenom: '', tel: '', indicatif: '972', email: '', hebreu: 'Débutant', prof: '' }])}>+ Ajouter Adulte</button>}
        </div>

        <div style={{ marginTop: '15px', padding: '15px', background: '#fff', borderRadius: '8px' }}>
           <label style={s.label}>🔗 LIEN DOSSIER NOTION (URL)</label>
           <div style={{display:'flex', gap:'10px'}}>
             <input style={s.input} value={lienNotion} onChange={e => setLienNotion(e.target.value)} placeholder="https://notion.so/..." />
             {lienNotion && <button type="button" onClick={() => window.open(lienNotion, '_blank')} style={s.btnNotion}>Ouvrir Notion</button>}
           </div>
        </div>

        <button type="submit" style={s.btnSave}>{idEnModification ? "💾 Mettre à jour" : "➕ Créer"}</button>
      </form>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {familles.filter(f => f.nom.toLowerCase().includes(recherche.toLowerCase())).map(f => (
          <div key={f.id} style={s.familyCard} onClick={() => chargerDossier(f)}>
            <strong>{f.nom.toUpperCase()}</strong>
            <div style={{fontSize: '0.8em', color: '#666'}}>{f.statut} | {f.data_adultes?.length} Ad.</div>
            {f.lien_notion && <div style={{color: '#2b6cb0', fontSize: '0.7em', marginTop: '5px'}}>🔗 Dossier Notion lié</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

const s = {
  form: { background: '#f7fafc', padding: '20px', borderRadius: '15px', marginBottom: '30px' },
  adultCard: { background: '#fff', padding: '15px', borderRadius: '10px', border: '1px solid #cbd5e0' },
  input: { width: '100%', padding: '10px', marginBottom: '5px', borderRadius: '6px', border: '1px solid #cbd5e0', boxSizing: 'border-box' as const },
  label: { fontSize: '0.75em', fontWeight: 'bold' as const, color: '#4a5568' },
  btnSave: { width: '100%', padding: '15px', background: '#2b6cb0', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', marginTop: '15px', fontWeight: 'bold' as const },
  btnNotion: { background: '#000', color: '#fff', padding: '10px', borderRadius: '6px', cursor: 'pointer', border: 'none' },
  familyCard: { background: '#fff', padding: '15px', borderRadius: '12px', border: '1px solid #e2e8f0', cursor: 'pointer' },
  search: { padding: '10px', borderRadius: '20px', border: '1px solid #cbd5e0', width: '200px' }
};

export default App;

