// src/screens/MovieListScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Image,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { Movie, ApiResponse } from '../types/Movie';
import { ListScreenProps } from '../types/Navigation';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; // padding kiri+kanan(32) + gap antar kolom(16)

const MovieListScreen = ({ navigation }: ListScreenProps) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get<ApiResponse>(
        'https://dummyjson.com/products?limit=20'
      );

      const mapped: Movie[] = response.data.products.map((p) => ({
        id: p.id,
        title: p.title,
        rating: p.rating,
        image: p.thumbnail,
        description: p.description,
        category: p.category,
        price: p.price,
        discountPercentage: p.discountPercentage,
        brand: p.brand,
        stock: p.stock,
        images: p.images,
      }));

      setMovies(mapped);
    } catch (err) {
      setError('Gagal mengambil data. Cek koneksi internet.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // === Loading State ===
  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#8B5CF6" />
        <Text style={styles.loadingText}>Memuat film...</Text>
      </SafeAreaView>
    );
  }

  // === Error State ===
  if (error) {
    return (
      <SafeAreaView style={[styles.container, styles.center]}>
        <Ionicons name="cloud-offline-outline" size={64} color="#6B7280" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={fetchMovies}>
          <Text style={styles.retryText}>Coba Lagi</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Pilih film featured = rating tertinggi
  const featured = [...movies].sort((a, b) => b.rating - a.rating)[0];
  const rest = movies.filter((m) => m.id !== featured.id);

  // === Success State ===
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />
      <FlatList
        data={rest}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Header App */}
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>Halo, Sinephile 👋</Text>
                <Text style={styles.headerTitle}>Movie Database</Text>
              </View>
              <TouchableOpacity style={styles.headerIcon}>
                <Ionicons name="search" size={22} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Featured Hero */}
            <Text style={styles.sectionTitle}>Featured</Text>
            <TouchableOpacity
              style={styles.heroCard}
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate('MovieDetail', { movie: featured })
              }
            >
              <Image source={{ uri: featured.image }} style={styles.heroImage} />
              <LinearGradient
                colors={['transparent', 'rgba(10,10,15,0.95)']}
                style={styles.heroGradient}
              />
              <View style={styles.heroContent}>
                <View style={styles.heroBadge}>
                  <Ionicons name="star" size={12} color="#FBBF24" />
                  <Text style={styles.heroBadgeText}>
                    {featured.rating.toFixed(1)}
                  </Text>
                </View>
                <Text style={styles.heroTitle} numberOfLines={2}>
                  {featured.title}
                </Text>
                <Text style={styles.heroCategory}>
                  {featured.category.toUpperCase()}
                </Text>
              </View>
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>Popular Now</Text>
          </>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() =>
              navigation.navigate('MovieDetail', { movie: item })
            }
          >
            <View style={styles.cardImageWrap}>
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              <View style={styles.ratingBadge}>
                <Ionicons name="star" size={10} color="#FBBF24" />
                <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
              </View>
            </View>
            <Text style={styles.cardTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.cardCategory}>{item.category}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  center: { justifyContent: 'center', alignItems: 'center' },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  row: { justifyContent: 'space-between', marginBottom: 20 },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  greeting: { color: '#9CA3AF', fontSize: 14, marginBottom: 4 },
  headerTitle: { color: '#fff', fontSize: 26, fontWeight: '800' },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1F1F2E',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Section
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    marginTop: 8,
  },

  // Hero
  heroCard: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    backgroundColor: '#1F1F2E',
  },
  heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  heroGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '70%',
  },
  heroContent: { position: 'absolute', bottom: 16, left: 16, right: 16 },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
    gap: 4,
  },
  heroBadgeText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  heroTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 4,
  },
  heroCategory: {
    color: '#C4B5FD',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
  },

  // Grid Card
  card: { width: CARD_WIDTH },
  cardImageWrap: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#1F1F2E',
  },
  cardImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 3,
  },
  ratingText: { color: '#fff', fontWeight: '700', fontSize: 11 },
  cardTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  cardCategory: {
    color: '#9CA3AF',
    fontSize: 11,
    marginTop: 2,
    textTransform: 'capitalize',
  },

  // Loading & Error
  loadingText: { color: '#9CA3AF', marginTop: 12 },
  errorText: {
    color: '#9CA3AF',
    textAlign: 'center',
    marginVertical: 16,
    paddingHorizontal: 32,
  },
  retryBtn: {
    backgroundColor: '#8B5CF6',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 24,
  },
  retryText: { color: '#fff', fontWeight: '700' },
});

export default MovieListScreen;