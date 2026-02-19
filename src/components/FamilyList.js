import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function FamilyList({ familles }) {
    return (_jsx("div", { className: "list-container", children: familles.map(f => (_jsxs("div", { className: "family-card", children: [_jsx("h3", { children: f.nom_famille }), _jsxs("p", { children: ["\uD83D\uDCCD Destination : ", f.ville_destination || 'À définir'] }), _jsx("span", { className: "badge", children: f.statut })] }, f.id))) }));
}
