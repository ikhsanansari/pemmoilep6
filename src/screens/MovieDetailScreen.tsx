// src/screens/MovieDetailScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { DetailScreenProps } from '../types/Navigation';

const { width } = Dimensions.get('window');
const HERO_HEIGHT = 420;

const MovieDetailScreen = ({ route, navigation }: DetailScreenProps) => {
  const { movie } = route.params;

  // Hitung harga setelah diskon
  const discountedPrice = (
    movie.price *
    (1 - movie.discountPercentage / 100)
  ).toFixed(2);

  // Render bintang berdasarkan rating
  const fullStars = Math.floor(movie.rating);
  const hasHalfStar = movie.rating % 1 >= 0.5;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image dengan gradient overlay */}
        <View style={styles.heroWrap}>
          <Image source={{ uri: movie.image }} style={styles.heroImage} />
          <LinearGradient
            colors={['rgba(10,10,15,0.5)', 'transparent', 'rgba(10,10,15,1)']}
            locations={[0, 0.4, 1]}
            style={styles.heroOverlay}
          />
        </View>

        {/* Konten Detail */}
        <View style={styles.content}>
          {/* Category Pill */}
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>
              {movie.category.toUpperCase()}
            </Text>
          </View>

          {/* Judul */}
          <Text style={styles.title}>{movie.title}</Text>

          {/* Meta info: rating + brand */}
          <View style={styles.metaRow}>
            <View style={styles.starRow}>
              {[...Array(5)].map((_, i) => (
                <Ionicons
                  key={i}
                  name={
                    i < fullStars
                      ? 'star'
                      : i === fullStars && hasHalfStar
                      ? 'star-half'
                      : 'star-outline'
                  }
                  size={16}
                  color="#FBBF24"
                />
              ))}
              <Text style={styles.ratingValue}>{movie.rating.toFixed(1)}</Text>
            </View>
            {movie.brand && (
              <>
                <View style={styles.dot} />
                <Text style={styles.metaText}>{movie.brand}</Text>
              </>
            )}
          </View>

          {/* Price Card */}
          <View style={styles.priceCard}>
            <View>
              <Text style={styles.priceLabel}>Harga</Text>
              <View style={styles.priceRow}>
                <Text style={styles.discountedPrice}>${discountedPrice}</Text>
                {movie.discountPercentage > 0 && (
                  <Text style={styles.originalPrice}>
                    ${movie.price.toFixed(2)}
                  </Text>
                )}
              </View>
            </View>
            {movie.discountPercentage > 0 && (
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>
                  -{movie.discountPercentage.toFixed(0)}%
                </Text>
              </View>
            )}
          </View>

          {/* Stock Status */}
          <View style={styles.stockRow}>
            <View
              style={[
                styles.stockDot,
                { backgroundColor: movie.stock > 0 ? '#10B981' : '#EF4444' },
              ]}
            />
            <Text style={styles.stockText}>
              {movie.stock > 0 ? `${movie.stock} tersedia` : 'Stok habis'}
            </Text>
          </View>

          {/* Sinopsis */}
          <Text style={styles.sectionTitle}>Sinopsis</Text>
          <Text style={styles.description}>{movie.description}</Text>

          {/* Gallery */}
          {movie.images && movie.images.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Galeri</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.gallery}
              >
                {movie.images.map((img, idx) => (
                  <Image
                    key={idx}
                    source={{ uri: img }}
                    style={styles.galleryImage}
                  />
                ))}
              </ScrollView>
            </>
          )}

          {/* Spacer untuk tombol bawah */}
          <View style={{ height: 120 }} />
        </View>
      </ScrollView>

      {/* Floating Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
        activeOpacity={0.8}
      >
        <Ionicons name="chevron-back" size={24} color="#fff" />
      </TouchableOpacity>

      {/* Sticky CTA Button */}
      <LinearGradient
        colors={['transparent', 'rgba(10,10,15,0.98)']}
        style={styles.ctaWrap}
      >
        <TouchableOpacity style={styles.ctaButton} activeOpacity={0.85}>
          <Ionicons name="bookmark-outline" size={20} color="#fff" />
          <Text style={styles.ctaText}>Tambah ke Watchlist</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },

  // Hero
  heroWrap: { width, height: HERO_HEIGHT, backgroundColor: '#1F1F2E' },
  heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  heroOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },

  // Content
  content: { paddingHorizontal: 20, marginTop: -40 },
  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(139,92,246,0.2)',
    borderWidth: 1,
    borderColor: '#8B5CF6',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    marginBottom: 12,
  },
  categoryText: {
    color: '#C4B5FD',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
    marginBottom: 12,
  },

  // Meta
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 8,
  },
  starRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  ratingValue: {
    color: '#fff',
    marginLeft: 6,
    fontWeight: '600',
    fontSize: 13,
  },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#6B7280' },
  metaText: { color: '#9CA3AF', fontSize: 13, fontWeight: '500' },

  // Price
  priceCard: {
    backgroundColor: '#16161F',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1F1F2E',
  },
  priceLabel: {
    color: '#9CA3AF',
    fontSize: 11,
    marginBottom: 4,
    fontWeight: '500',
  },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  discountedPrice: { color: '#fff', fontSize: 22, fontWeight: '800' },
  originalPrice: {
    color: '#6B7280',
    fontSize: 14,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: '#10B981',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  discountText: { color: '#fff', fontWeight: '800', fontSize: 12 },

  // Stock
  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  stockDot: { width: 8, height: 8, borderRadius: 4 },
  stockText: { color: '#D1D5DB', fontSize: 13, fontWeight: '500' },

  // Section
  sectionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
    marginTop: 8,
  },
  description: {
    color: '#D1D5DB',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
  },

  // Gallery
  gallery: { gap: 12, paddingVertical: 8 },
  galleryImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
    backgroundColor: '#1F1F2E',
  },

  // Floating buttons
  backButton: {
    position: 'absolute',
    top: 48,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ctaWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 24,
    paddingBottom: 32,
    paddingHorizontal: 20,
  },
  ctaButton: {
    backgroundColor: '#8B5CF6',
    paddingVertical: 16,
    borderRadius: 28,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  ctaText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});

export default MovieDetailScreen;