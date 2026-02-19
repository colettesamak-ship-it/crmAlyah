import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import FamilyForm from './components/FamilyForm';
function App() {
    const [familles, setFamilles] = useState([]);
    const fetchFamilles = async () => {
        const { data } = await supabase
            .from('familles')
            .select('*')
            .order('created_at', { ascending: false });
        setFamilles(data || []);
    };
    useEffect(() => { fetchFamilles(); }, []);
    return (_jsxs("div", { className: "main-layout", children: [_jsxs("header", { children: [_jsx("h1", { children: "Alyah CRM v7" }), _jsx("p", { children: "Accompagnement des familles vers Isra\u00EBl" })] }), _jsxs("main", { children: [_jsx(FamilyForm, { onFamilyAdded: fetchFamilles }), _jsx("div", { className: "list-container", children: familles.map(f => (_jsxs("div", { className: "family-card", children: [_jsx("h3", { children: f.nom_famille }), _jsxs("p", { children: ["\uD83D\uDCCD Destination : ", f.ville_destination || 'À définir'] }), _jsx("span", { className: "badge", children: f.statut })] }, f.id))) })] })] }));
}
export default App;
