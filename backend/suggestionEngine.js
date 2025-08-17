// backend/suggestionEngine.js

function getAllSpots(statesData, unionTerritoriesData) {
    // ... (This function remains the same as before)
    let allSpots = [];
    statesData.forEach(state => {
        allSpots.push(...state.places.famous.map(p => ({...p, state: state.state })));
        allSpots.push(...state.places.hidden.map(p => ({...p, state: state.state })));
    });
    if (unionTerritoriesData) {
        unionTerritoriesData.forEach(ut => {
            allSpots.push(...ut.places.famous.map(p => ({...p, state: ut.state })));
            allSpots.push(...ut.places.hidden.map(p => ({...p, state: ut.state })));
        });
    }
    return allSpots;
}

const keywordMapping = {
    // ... (This object remains the same)
};

// --- NEW: Teach the AI about Indian geography ---
const regions = {
    'south': ["Andhra Pradesh", "Karnataka", "Kerala", "Tamil Nadu", "Telangana", "Andaman & Nicobar", "Lakshadweep", "Puducherry"],
    'north': ["Jammu & Kashmir", "Ladakh", "Himachal Pradesh", "Punjab", "Uttarakhand", "Haryana", "Delhi", "Chandigarh", "Uttar Pradesh", "Rajasthan"],
    'east': ["Bihar", "Jharkhand", "Odisha", "West Bengal", "Sikkim"],
    'west': ["Gujarat", "Goa", "Maharashtra", "Dadra & Nagar Haveli and Daman & Diu"],
    'central': ["Madhya Pradesh", "Chhattisgarh"],
    'northeast': ["Arunachal Pradesh", "Assam", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Tripura"]
};

// --- UPGRADED SUGGESTION FUNCTION ---
function getSuggestion(query, allSpots) {
    const lowerCaseQuery = query.toLowerCase();
    let filteredSpots = [...allSpots];

    // 1. Check for a region and filter the list first
    let regionFound = null;
    for (const regionName in regions) {
        if (lowerCaseQuery.includes(regionName)) {
            regionFound = regionName;
            break;
        }
    }

    if (regionFound) {
        console.log(`Filtering for region: ${regionFound}`);
        const statesInRegion = regions[regionFound];
        filteredSpots = allSpots.filter(spot => statesInRegion.includes(spot.state));
    }
    
    // 2. Find primary themes from the query
    const themes = [];
    for (const theme in keywordMapping) {
        if (lowerCaseQuery.includes(theme)) {
            themes.push(theme); // Push the main theme itself for higher weight
            themes.push(...keywordMapping[theme]);
        }
    }
    
    const searchTerms = themes.length > 0 ? themes : lowerCaseQuery.split(' ');
    
    // 3. Score the remaining spots
    const matchedSpots = [];
    filteredSpots.forEach(spot => {
        let score = 0;
        const spotName = spot.name.toLowerCase();
        const spotDescription = spot.description ? spot.description.toLowerCase() : '';

        searchTerms.forEach(term => {
            // Higher score for matches in the name
            if (spotName.includes(term)) {
                score += 2;
            }
            // Lower score for matches in the description
            if (spotDescription.includes(term)) {
                score += 1;
            }
        });

        if (score > 0) {
            matchedSpots.push({ ...spot, score });
        }
    });

    if (matchedSpots.length === 0) {
        return null;
    }

    // 4. Sort by score and return the top 3 matches
    matchedSpots.sort((a, b) => b.score - a.score);
    return matchedSpots.slice(0, 3);
}

module.exports = { getAllSpots, getSuggestion };