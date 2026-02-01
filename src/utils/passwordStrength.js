/**
 * Calculate password strength score (0-4)
 * Simplified for easier "Strong" status (e.g., Admin@123#)
 */
export const calculatePasswordStrength = (password) => {
    if (!password) return 0;

    let score = 0;
    const length = password.length;

    // Simplified length scoring (8, 10, 12 instead of 8, 12, 16)
    if (length >= 8) score++;
    if (length >= 10) score++;
    if (length >= 12) score++;

    // Complexity scoring
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    const complexityCount = [hasLower, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;

    // More lenient complexity scoring
    if (complexityCount >= 2) score++;
    if (complexityCount >= 3) score++;
    // If all 4 types are present at 8+ chars, give max strength
    if (complexityCount === 4 && length >= 8) score++;

    // Cap at 4
    return Math.min(score, 4);
};

/**
 * Get glow style based on password strength
 * Returns shadow color, border color, and glow intensity
 */
export const getPasswordGlowStyle = (strength) => {
    const glowStyles = {
        0: {
            // No password - neutral
            shadowColor: '#ccc',
            borderColor: '#ccc',
            shadowOpacity: 0,
            shadowRadius: 0,
            elevation: 0,
        },
        1: {
            // Weak - Soft pulsing red
            shadowColor: '#ef4444', // Red
            borderColor: '#fca5a5',
            shadowOpacity: 0.4,
            shadowRadius: 8,
            elevation: 4,
        },
        2: {
            // Fair - Amber
            shadowColor: '#f59e0b', // Amber
            borderColor: '#fcd34d',
            shadowOpacity: 0.45,
            shadowRadius: 10,
            elevation: 5,
        },
        3: {
            // Good - Orange to Green transition
            shadowColor: '#fb923c', // Orange
            borderColor: '#fdba74',
            shadowOpacity: 0.5,
            shadowRadius: 12,
            elevation: 6,
        },
        4: {
            // Strong - Radiant emerald green
            shadowColor: '#10b981', // Emerald
            borderColor: '#6ee7b7',
            shadowOpacity: 0.6,
            shadowRadius: 14,
            elevation: 8,
        },
    };

    return glowStyles[strength] || glowStyles[0];
};

/**
 * Get strength label and color
 */
export const getPasswordStrengthInfo = (strength) => {
    const strengthInfo = {
        0: { label: '', color: '#999' },
        1: { label: 'Weak', color: '#ef4444' },
        2: { label: 'Fair', color: '#f59e0b' },
        3: { label: 'Good', color: '#fb923c' },
        4: { label: 'Strong', color: '#10b981' },
    };

    return strengthInfo[strength] || strengthInfo[0];
};
