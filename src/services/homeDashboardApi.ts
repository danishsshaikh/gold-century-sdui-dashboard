import { Platform } from 'react-native';
import { assertValidSDUIResponse } from '../sdui/schemaValidation';
import type { SDUIResponse } from '../sdui/types';

const MOCK_API_ORIGIN =
  Platform.OS === 'android' ? 'http://10.0.2.2:3001' : 'http://localhost:3001';
const HOME_DASHBOARD_SCHEMA_URL = `${MOCK_API_ORIGIN}/api/v1/screens/home-dashboard`;

let lastSuccessfulResponse: SDUIResponse | null = null;

export async function fetchHomeDashboard(): Promise<SDUIResponse> {
  try {
    const response = await fetch(HOME_DASHBOARD_SCHEMA_URL);

    if (!response.ok) {
      throw new Error(`Schema request failed with ${response.status}`);
    }

    const data = await response.json();
    assertValidSDUIResponse(data);
    lastSuccessfulResponse = data;
    return data;
  } catch (error) {
    if (lastSuccessfulResponse) {
      return lastSuccessfulResponse;
    }

    throw error;
  }
}
