import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { fonts } from '../../../../styles/fonts';

const HomeStats = ({ stats }) => {
    return (
        <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: '#F0F0F0', borderWidth: 1, borderColor: '#DEDEDE', elevation: 2 }]}>
                <Text style={styles.statNumber}>{stats.totalLeads}</Text>
                <Text style={styles.statLabel}>Total Leads</Text>
            </View>
            <View style={[styles.statCard, { elevation: 2 }]}>
                <Text style={styles.statNumber}>{stats.newLeads}</Text>
                <Text style={styles.statLabel}>New Leads</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    statCard: {
        backgroundColor: '#fff',
        borderRadius: 6,
        padding: 20,
        width: '49%',
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 32,
        fontFamily: fonts.PoppinsBold,
        color: '#000',
    },
    statLabel: {
        fontSize: 14,
        color: '#666',
        fontFamily: fonts.PoppinsMedium,
    },
});

export default HomeStats;
