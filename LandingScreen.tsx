import React from 'react';
import { FlatList, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Card, Title, Paragraph, ActivityIndicator } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useMetalPrice } from './Services/api';
import { metals } from './Config';

type Metal = typeof metals[number];
type RootStackParamList = { Details: { metal: Metal } };
type NavigationProp = StackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get('window');

const MetalTile: React.FC<{ metal: Metal }> = ({ metal }) => {
  const navigation = useNavigation<NavigationProp>();
  const { data, loading, error } = useMetalPrice(metal.symbol);

  return (
    <TouchableOpacity 
      style={styles.tile}
      onPress={() => navigation.navigate('Details', { metal })}
      activeOpacity={0.8}
    >
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>{metal.name}</Title>
          {loading ? (
            <ActivityIndicator animating size="small" />
          ) : error ? (
            <Paragraph style={styles.error} numberOfLines={1}>
              {error}
            </Paragraph>
          ) : data ? (
            <>
              <Paragraph style={styles.price}>
                ${data.price?.toFixed(2)} / oz
              </Paragraph>
              <Paragraph style={styles.timestamp} numberOfLines={1}>
                {new Date(data.timestamp * 1000).toLocaleTimeString()}
              </Paragraph>
            </>
          ) : null}
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

export default function LandingScreen() {
  return (
    <FlatList<Metal>
      data={metals}
      renderItem={({ item }) => <MetalTile metal={item} />}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.list}
      numColumns={2}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16 },
  tile: { flex: 1, margin: 8, width: (width - 64) / 2 },
  card: { height: 140, justifyContent: 'center' },
  title: { fontSize: 18, marginBottom: 8 },
  price: { fontSize: 20, fontWeight: 'bold', color: '#FFD700' },
  timestamp: { fontSize: 12, color: '#666' },
  error: { color: '#f44336', fontSize: 12 },
});