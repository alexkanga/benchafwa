// API utilities for backend communication

const API_BASE = "/api/admin";

// Generic GET request
export async function apiGet<T>(
  endpoint: string,
  params?: Record<string, string>
): Promise<T | null> {
  try {
    const queryString = params ? new URLSearchParams(params).toString() : "";
    const url = `${API_BASE}${endpoint}${queryString ? `?${queryString}` : ""}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      console.error(`API GET ${endpoint} failed:`, response.status);
      return null;
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API GET ${endpoint} error:`, error);
    return null;
  }
}

// Generic POST request
export async function apiPost<T>(
  endpoint: string,
  data: any
): Promise<T | null> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      console.error(`API POST ${endpoint} failed:`, response.status);
      return null;
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API POST ${endpoint} error:`, error);
    return null;
  }
}

// Generic PUT request
export async function apiPut<T>(
  endpoint: string,
  id: string | number,
  data: any
): Promise<T | null> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      console.error(`API PUT ${endpoint}/${id} failed:`, response.status);
      return null;
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API PUT ${endpoint}/${id} error:`, error);
    return null;
  }
}

// Generic DELETE request
export async function apiDelete(
  endpoint: string,
  id: string | number
): Promise<{ success: boolean } | null> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}/${id}`, {
      method: "DELETE",
    });
    
    if (!response.ok) {
      console.error(`API DELETE ${endpoint}/${id} failed:`, response.status);
      return null;
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API DELETE ${endpoint}/${id} error:`, error);
    return null;
  }
}

// Generic PATCH request
export async function apiPatch<T>(
  endpoint: string,
  id: string | number,
  data: any
): Promise<T | null> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      console.error(`API PATCH ${endpoint}/${id} failed:`, response.status);
      return null;
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API PATCH ${endpoint}/${id} error:`, error);
    return null;
  }
}
