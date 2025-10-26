// src/utils/imageMapper.js

// Constructor Logos
import alpineLogo from '../assets/alpine.png';
import astonMartinLogo from '../assets/aston_martin.png';
import ferrariLogo from '../assets/ferrari.png';
import haasLogo from '../assets/haas.png';
import mclarenLogo from '../assets/mclaren.png';
import mercedesLogo from '../assets/mercedes.png';
import williamsLogo from '../assets/williams.png';
import kickSauberLogo from '../assets/kicksauber.png';
import redBullRacingLogo from '../assets/redbull_racing.png';
import racingBullsLogo from '../assets/racing_bulls.png';

export const constructorLogos = {
    'alpine': alpineLogo,
    'aston_martin': astonMartinLogo,
    'ferrari': ferrariLogo,
    'haas': haasLogo,
    'mclaren': mclarenLogo,
    'mercedes': mercedesLogo,
    'red_bull': redBullRacingLogo, // API ID: 'red_bull'
    'williams': williamsLogo,
    'rb': racingBullsLogo, // API ID: 'rb'
    'sauber': kickSauberLogo, // API ID: 'sauber'
};

// Circuit Maps
import albertParkCircuit from '../assets/Circuit_Albert_Park.png';
import bahrainCircuit from '../assets/bahrain_circuit.png';
import bakuCircuit from '../assets/baku_circuit.png';
import barcelonaCircuit from '../assets/barcelona_circuit.png'; // Used for API ID 'catalunya'
import jeddahCircuit from '../assets/jeddah_circuit.png';
import lasVegasCircuit from '../assets/LasVegas_circuit.png'; // Used for API ID 'vegas'
import lusailCircuit from '../assets/lusail_circuit.png'; // Used for API ID 'losail'
import singaporeCircuit from '../assets/singapore_circuit.png'; // Used for API ID 'marina_bay'
import monacoCircuit from '../assets/Circuit_Monaco.png';
import montrealCircuit from '../assets/Circuit_Montreal.png'; // Used for API ID 'villeneuve'
import silverstoneCircuit from '../assets/silverstone_circuit.png';
import spaCircuit from '../assets/Circuit_spa.png';
import suzukaCircuit from '../assets/suzuka_circuit.png';
import yasMarinaCircuit from '../assets/YasMarina_Circuit.png';
import imolaCircuit from '../assets/Circuit_Imola.png';
import mexicoCityCircuit from '../assets/Mexico_circuit.png'; // Used for API ID 'rodriguez'
import shanghaiCircuit from '../assets/shanghai_circuit.png';
import zandvoortCircuit from '../assets/Circuit_Zandvoort.png';
import saopauloCircuit from '../assets/saopaulo_circuit.png'; // Used for API ID 'interlagos'
import austinCircuit from '../assets/Austin_circuit.png'; // Used for API ID 'americas'
import hungaroringCircuit from '../assets/Circuit_Hungaroring.png';
import monzaCircuit from '../assets/Circuit_Monza.png';
import redBullRingCircuit from '../assets/Circuit_A1.png'; // Used for API ID 'red_bull_ring'
import miamiCircuit from '../assets/miami_circuit.png';

export const circuitMaps = {
    'albert_park': albertParkCircuit,
    'bahrain': bahrainCircuit,
    'baku': bakuCircuit,
    'jeddah': jeddahCircuit,
    'monaco': monacoCircuit,
    'silverstone': silverstoneCircuit,
    'spa': spaCircuit,
    'suzuka': suzukaCircuit,
    'yas_marina': yasMarinaCircuit,
    'imola': imolaCircuit,
    'shanghai': shanghaiCircuit,
    'zandvoort': zandvoortCircuit,
    'hungaroring': hungaroringCircuit,
    'monza': monzaCircuit,
    'miami': miamiCircuit,
    'americas': austinCircuit,
    'catalunya': barcelonaCircuit,
    'interlagos': saopauloCircuit,
    'losail': lusailCircuit,
    'marina_bay': singaporeCircuit,
    'red_bull_ring': redBullRingCircuit,
    'rodriguez': mexicoCityCircuit,
    'vegas': lasVegasCircuit,
    'villeneuve': montrealCircuit,
};

// Default placeholder image
import defaultPlaceholder from '../assets/default_f1_placeholder.jpg';
export const getDefaultImage = () => defaultPlaceholder;

// Helper to get constructor logo, standardizes ID to match map keys
export const getConstructorLogo = (constructorId) => {
    // Return default when missing
    if (!constructorId) return getDefaultImage();

    // Normalize: lowercase, replace non-alnum with underscore, collapse repeats, trim
    const normalizedId = constructorId.toLowerCase()
        .replace(/[^a-z0-9]/g, '_')
        .replace(/_+/g, '_')
        .replace(/^_|_$/g, '');

    // Build candidate keys to try (handles API variations like 'Alpine F1 Team', 'Red Bull Racing', etc.)
    const candidates = new Set();
    candidates.add(normalizedId);

    // Strip common suffixes
    candidates.add(normalizedId.replace(/_(f1|team|formula_one|formula|one|racing|racing_team|formula_one_team)$/g, ''));

    // Token-based attempts: keep only meaningful tokens
    const tokens = normalizedId.split('_').filter(t => t && !['f1', 'team', 'formula', 'one', 'racing'].includes(t));
    if (tokens.length) candidates.add(tokens.join('_'));
    if (tokens.length > 1) candidates.add(tokens.slice(0, 2).join('_'));
    if (tokens.length) candidates.add(tokens[0]);

    // Some common aliases
    const aliasMap = {
        'redbull': 'red_bull',
        'redbullracing': 'red_bull',
        'red_bull_racing': 'red_bull',
        'rb': 'rb'
    };

    // Try candidates in order and return the first matching local asset
    for (const c of Array.from(candidates)) {
        if (!c) continue;
        if (constructorLogos[c]) return constructorLogos[c];
        const alt = aliasMap[c];
        if (alt && constructorLogos[alt]) return constructorLogos[alt];
    }

    // Fallback to default placeholder
    return getDefaultImage();
};

// Helper to get circuit map, standardizes ID to match map keys
export const getCircuitMap = (circuitId) => {
    const normalizedId = circuitId ? circuitId.toLowerCase().replace(/[^a-z0-9]/g, '_') : '';
    return circuitMaps[normalizedId] || getDefaultImage();
};