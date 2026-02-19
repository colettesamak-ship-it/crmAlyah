import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { supabase } from '../supabaseClient';
export default function FamilyForm({ onFamilyAdded }) {
    const [nom, setNom] = useState('');
    const [ville, setVille] = useState('');
    const handleSubmit = async (e) => {
        e.preventDefault();
        const { error } = await supabase
            .from('familles')
            .insert([{ nom_famille: nom, ville_destination: ville, statut: 'Prospect' }]);
        if (error)
            alert(error.message);
        else {
            setNom('');
            setVille('');
            onFamilyAdded(); // Rafraîchit la liste automatiquement
        }
    };
    return (_jsxs("form", { onSubmit: handleSubmit, className: "form-container", children: [_jsx("input", { type: "text", placeholder: "Nom de famille", value: nom, onChange: (e) => setNom(e.target.value), required: true }), _jsx("input", { type: "text", placeholder: "Ville de destination (ex: Naharya)", value: ville, onChange: (e) => setVille(e.target.value) }), _jsx("button", { type: "submit", children: "Enregistrer la famille" })] }));
}
