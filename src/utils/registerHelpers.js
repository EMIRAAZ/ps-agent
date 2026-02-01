/**
 * Get display text for selected languages
 * @param {Array} selectedLanguages - Array of selected language IDs
 * @param {Array} languages - Array of all available languages
 * @returns {string} - Comma-separated language names or placeholder
 */
export const getSelectedLanguagesText = (selectedLanguages, languages) => {
    if (selectedLanguages.length === 0) {
        return 'Select Speaking Languages';
    }

    const selectedNames = selectedLanguages
        .map(languageId => {
            const language = languages.find(lang => lang.value === languageId);
            return language ? language.label : '';
        })
        .filter(name => name !== '');

    return selectedNames.join(', ');
};

/**
 * Get error message data for modal display
 * @param {string} errorType - Type of error
 * @returns {Object} - Object with heading and subheading
 */
export const getErrorModalData = (errorType) => {
    switch (errorType) {
        case 'username_exists':
            return {
                heading: 'Username Already Taken',
                subheading: 'This username is already in use. Please choose a different username and try again.',
            };
        case 'email_exists':
            return {
                heading: 'Email Already Registered',
                subheading: 'This email is already registered. Please use a different email address or try logging in.',
            };
        default:
            return {
                heading: 'Error',
                subheading: 'An unexpected error occurred. Please try again.',
            };
    }
};
