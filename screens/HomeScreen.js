import { useFocusEffect } from '@react-navigation/native';
import axios from 'axios';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function HomeScreen({ navigation, route }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const lastAddedStudentIdRef = useRef(null);

  const fetchStudents = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const response = await axios.get(API_URL);
      const apiData = response.data;
      const apiIds = new Set(apiData.map((user) => user.id));

      setStudents((prev) => {
        const localStudents = prev.filter((student) => !apiIds.has(student.id));
        return [...localStudents, ...apiData];
      });
    } catch (err) {
      setError('Failed to load students. Please pull to refresh and try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  useFocusEffect(
    useCallback(() => {
      const newStudent = route.params?.newStudent;
      if (!newStudent || lastAddedStudentIdRef.current === newStudent.id) {
        return;
      }

      lastAddedStudentIdRef.current = newStudent.id;
      setStudents((prev) => {
        if (prev.some((student) => student.id === newStudent.id)) {
          return prev;
        }
        return [newStudent, ...prev];
      });
      navigation.setParams({ newStudent: undefined });
    }, [route.params?.newStudent, navigation])
  );

  const onRefresh = () => {
    fetchStudents(true);
  };

  const renderStudentCard = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('StudentDetailScreen', { student: item })
      }
      activeOpacity={0.85}
    >
      <Text style={styles.cardName}>{item.name}</Text>
      <Text style={styles.cardDetail}>{item.email}</Text>
      <Text style={styles.cardDetail}>{item.phone}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading students...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.navigate('AddStudentScreen')}
        >
          <Text style={styles.headerButtonText}>+ Add Student</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.headerButtonSecondary}
          onPress={() => navigation.navigate('ScrollInfoScreen')}
        >
          <Text style={styles.headerButtonSecondaryText}>Scroll Demo</Text>
        </TouchableOpacity>
      </View>

      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}

      <FlatList
        data={students}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderStudentCard}
        contentContainerStyle={styles.listContent}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No students found.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#475569',
  },
  header: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 10,
  },
  headerButton: {
    flex: 1,
    backgroundColor: 'black',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  headerButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  headerButtonSecondary: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'gray',
  },
  headerButtonSecondaryText: {
    color: 'black',
    fontSize: 15,
    fontWeight: '600',
  },
  errorText: {
    color: '#dc2626',
    textAlign: 'center',
    marginHorizontal: 16,
    marginBottom: 8,
    fontSize: 14,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 6,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  cardName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
  },
  cardDetail: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 2,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#64748b',
  },
});
