import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const JOBS_API_URL = 'https://testapi.getlokalapp.com/common/jobs';

type JobPrimaryDetails = {
  Place?: string;
  Salary?: string;
  [key: string]: string | undefined;
};

type Job = {
  id: number;
  title?: string;
  primary_details?: JobPrimaryDetails;
  salary_min?: number | null;
  salary_max?: number | null;
  whatsapp_no?: string | null;
  custom_link?: string | null;
};

type JobsResponse = {
  results?: Job[];
};

function formatSalary(job: Job) {
  if (job.primary_details?.Salary) {
    return job.primary_details.Salary;
  }

  if (job.salary_min && job.salary_max) {
    return `₹${job.salary_min} - ₹${job.salary_max}`;
  }

  if (job.salary_min) {
    return `₹${job.salary_min}+`;
  }

  return 'Salary not disclosed';
}

function formatPhone(job: Job) {
  if (job.whatsapp_no) {
    return job.whatsapp_no;
  }

  if (job.custom_link?.startsWith('tel:')) {
    return job.custom_link.replace('tel:', '');
  }

  return 'Not available';
}

function formatLocation(job: Job) {
  return job.primary_details?.Place || 'Location not available';
}

function JobCard({ job }: { job: Job }) {
  return (
    <View style={styles.card}>
      <Text style={styles.jobTitle}>{job.title || 'Untitled job opening'}</Text>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Salary</Text>
          <Text style={styles.detailValue}>{formatSalary(job)}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Phone</Text>
          <Text style={styles.detailValue}>{formatPhone(job)}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Location</Text>
          <Text style={styles.detailValue}>{formatLocation(job)}</Text>
        </View>
      </View>
    </View>
  );
}

function LokalAppScreen() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [initialLoading, setInitialLoading] = useState(true);
  const [footerLoading, setFooterLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fetchingRef = useRef(false);

  // One fetch function powers initial load, pull-to-refresh, retry, and pagination.
  const fetchJobs = useCallback(async (pageToLoad: number, replace = false) => {
    if (fetchingRef.current) {
      return;
    }

    fetchingRef.current = true;
    setError(null);

    if (pageToLoad === 1 && !replace) {
      setInitialLoading(true);
    } else if (pageToLoad > 1) {
      setFooterLoading(true);
    }

    try {
      const response = await fetch(`${JOBS_API_URL}?page=${pageToLoad}`);

      if (!response.ok) {
        throw new Error('Unable to fetch jobs');
      }

      const data: JobsResponse = await response.json();
      const nextJobs = Array.isArray(data.results) ? data.results : [];

      setJobs(currentJobs => {
        if (replace) {
          return nextJobs;
        }

        const existingIds = new Set(currentJobs.map(job => job.id));
        const uniqueJobs = nextJobs.filter(job => !existingIds.has(job.id));
        return [...currentJobs, ...uniqueJobs];
      });
      setPage(pageToLoad);
      setHasMore(nextJobs.length > 0);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : 'Something went wrong while loading jobs',
      );
    } finally {
      fetchingRef.current = false;
      setInitialLoading(false);
      setFooterLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Filter only by title, while keeping pagination independent from the search box.
  const filteredJobs = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();

    if (!normalizedSearch) {
      return jobs;
    }

    return jobs.filter(job =>
      (job.title || '').toLowerCase().includes(normalizedSearch),
    );
  }, [jobs, searchText]);

  useEffect(() => {
    fetchJobs(1);
  }, [fetchJobs]);

  const handleLoadMore = useCallback(() => {
    if (!initialLoading && !footerLoading && hasMore) {
      fetchJobs(page + 1);
    }
  }, [fetchJobs, footerLoading, hasMore, initialLoading, page]);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setHasMore(true);
    fetchJobs(1, true);
  }, [fetchJobs]);

  const handleRetry = useCallback(() => {
    // Show the full-page loader on retry only when there is no existing list.
    if (jobs.length === 0) {
      setInitialLoading(true);
    }

    fetchJobs(1, true);
  }, [fetchJobs, jobs.length]);

  if (initialLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Loading jobs...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.headerTitle}>Job Openings</Text>
      <Text style={styles.headerSubtitle}>Latest jobs from Lokal</Text>

      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
        onChangeText={setSearchText}
        placeholder="Search job by title"
        placeholderTextColor="#94A3B8"
        returnKeyType="search"
        style={styles.searchInput}
        value={searchText}
      />

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={handleRetry}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      <FlatList
        data={filteredJobs}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => <JobCard job={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {searchText.trim()
              ? 'No jobs matched your search.'
              : 'No job openings found.'}
          </Text>
        }
        ListFooterComponent={
          footerLoading ? (
            <ActivityIndicator
              color="#2563EB"
              size="small"
              style={styles.footerLoader}
            />
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F4F6F8',
  },
  loadingText: {
    marginTop: 12,
    color: '#475569',
    fontSize: 15,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#0F172A',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0,
  },
  headerSubtitle: {
    color: '#64748B',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0,
    marginTop: 4,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderColor: '#CBD5E1',
    borderRadius: 8,
    borderWidth: 1,
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0,
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  listContent: {
    gap: 12,
    paddingBottom: 24,
    paddingTop: 18,
  },
  card: {
    gap: 14,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderWidth: 1,
    padding: 16,
  },
  jobTitle: {
    color: '#111827',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 24,
  },
  details: {
    gap: 10,
  },
  detailRow: {
    flexDirection: 'row',
    gap: 12,
  },
  detailLabel: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0,
    minWidth: 72,
  },
  detailValue: {
    color: '#1E293B',
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 20,
  },
  errorBox: {
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    marginTop: 16,
    padding: 12,
  },
  errorText: {
    color: '#991B1B',
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0,
  },
  retryButton: {
    backgroundColor: '#2563EB',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0,
  },
  emptyText: {
    color: '#64748B',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0,
    paddingTop: 40,
    textAlign: 'center',
  },
  footerLoader: {
    paddingVertical: 18,
  },
});

export default LokalAppScreen;
