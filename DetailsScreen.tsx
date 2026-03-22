import React from 'react';
import { ScrollView, View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Card, Title, useTheme } from 'react-native-paper';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useMetalPrice } from './Services/api';
import { metals } from './Config';

export default function DetailsScreen({ route }: { route: any }) {
  const { metal } = route.params;
  const { data, loading, error } = useMetalPrice(metal.symbol);
  const theme = useTheme();

  // Mock OHLC data (replace with real API call)
  const ohlc = data ? {
    open: data.price * 0.995,
    high: data.price * 1.005,
    low: data.price * 0.99,
    close: data.price * 1.002,
  } : null;

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>Loading {metal.name}...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>{metal.name} {metal.purity ? `(${metal.purity})` : ''}</Title>
          
          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>${data?.price.toFixed(2)} / oz</Text>
            <Text style={styles.change}>↑ 0.5% today</Text>
          </View>

          <View style={styles.stats}>
            <View style={styles.statRow}>
              <Text style={styles.label}>Open:</Text>
              <Text style={styles.value}>${ohlc?.open.toFixed(2)}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.label}>High:</Text>
              <Text style={styles.value}>${ohlc?.high.toFixed(2)}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.label}>Low:</Text>
              <Text style={styles.value}>${ohlc?.low.toFixed(2)}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.label}>Close:</Text>
              <Text style={styles.value}>${ohlc?.close.toFixed(2)}</Text>
            </View>
          </View>

          <Text style={styles.timestamp}>
            Updated: {new Date(data?.timestamp! * 1000).toLocaleString()}
          </Text>
          <Text style={styles.localTime}>
            Local Time: {new Date().toLocaleString()}
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  card: { marginBottom: 16 },
  title: { fontSize: 24, marginBottom: 16 },
  priceContainer: { alignItems: 'center', marginBottom: 24 },
  currentPrice: { fontSize: 36, fontWeight: 'bold', color: '#FFD700' },
  change: { fontSize: 16, color: '#4CAF50' },
  stats: { marginBottom: 16 },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  label: { fontSize: 16, color: '#666' },
  value: { fontSize: 16, fontWeight: '500' },
  timestamp: { fontSize: 14, color: '#888', marginBottom: 4 },
  localTime: { fontSize: 14, color: '#888' },
  error: { color: '#f44336', fontSize: 16 },
  loadingText: { marginTop: 8, fontSize: 16 },
});