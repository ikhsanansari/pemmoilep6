// src/types/navigation.ts
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Movie } from './Movie';

export type RootStackParamList = {
  MovieList: undefined;
  MovieDetail: { movie: Movie };
};

export type ListScreenProps = NativeStackScreenProps<RootStackParamList, 'MovieList'>;
export type DetailScreenProps = NativeStackScreenProps<RootStackParamList, 'MovieDetail'>;