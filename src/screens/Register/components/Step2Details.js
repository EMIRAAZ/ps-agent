import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { DropdownField, MultiSelectField, ErrorText } from '../../../components/common';

const { width } = Dimensions.get('window');

const Step2Details = ({
    formData, updateField, errors,
    countries, countriesLoading,
    languages, languagesLoading, getSelectedLanguagesText
}) => {

    console.log(languages, 'languages')
    return (
        <View style={styles.stepPage}>
            <View style={styles.dropdownContainer}>
                <DropdownField
                    label="Country"
                    data={countries}
                    value={formData.country}
                    onChange={(item) => updateField('country', item.value)}
                    placeholder="Select Country"
                    required
                    error={errors.country}
                    showSuccess={!errors.country && formData.country}
                    loading={countriesLoading}
                    loadingText="Loading..."
                    searchPlaceholder="Search countries..."
                />
            </View>
            <ErrorText message={errors.country} />

            <View style={styles.dropdownContainer}>
                <MultiSelectField
                    label="Languages"
                    data={languages}
                    value={formData.languages}
                    onChange={(items) => updateField('languages', items)}
                    placeholder={getSelectedLanguagesText(formData.languages, languages) || "Select Languages"}
                    required
                    error={errors.languages}
                    showSuccess={!errors.languages && formData.languages.length > 0}
                    loading={languagesLoading}
                    loadingText="Loading..."
                    searchPlaceholder="Search languages..."
                />
            </View>
            <ErrorText message={errors.languages} />
        </View>
    );
};

const styles = StyleSheet.create({
    stepPage: {
        width: width,
        paddingHorizontal: 12,
    },
    dropdownContainer: {
        marginBottom: 4,
    },
});

export default Step2Details;
