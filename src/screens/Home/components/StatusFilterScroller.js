import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { fonts } from '../../../../styles/fonts';

const StatusFilterScroller = ({ statusFilters, selectedStatus, setSelectedStatus }) => {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.statusFilterScrollView}
            contentContainerStyle={styles.statusFilterContent}
        >
            {statusFilters.map((status) => (
                <TouchableOpacity
                    key={status.value}
                    style={[
                        styles.statusFilter,
                        selectedStatus === status.value && styles.activeStatusFilter
                    ]}
                    onPress={() => setSelectedStatus(status.value)}
                >
                    <Text style={[
                        styles.statusFilterText,
                        selectedStatus === status.value && styles.activeStatusFilterText
                    ]}>
                        {status.label}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    statusFilterScrollView: {
        marginBottom: 10,
        maxHeight: 40,
    },
    statusFilterContent: {
        paddingHorizontal: 4,
        gap: 5,
    },
    statusFilter: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 15,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 80,
        height: 40,
    },
    activeStatusFilter: {
        backgroundColor: '#000',
        borderColor: '#000',
    },
    statusFilterText: {
        fontSize: 12,
        color: '#666',
        fontFamily: fonts.PoppinsRegular,
    },
    activeStatusFilterText: {
        color: '#fff',
        fontFamily: fonts.PoppinsMedium,
    },
});

export default StatusFilterScroller;
