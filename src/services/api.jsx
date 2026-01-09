const API_BASE_URL = "http://localhost:8080/api/recommendations";

// API isteği için timeout süresi (ms)
const REQUEST_TIMEOUT = 10000;

// Fetch wrapper with timeout
async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      mode: 'cors'
      // credentials kaldırıldı - CORS sorununa neden oluyordu
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('İstek zaman aşımına uğradı. Lütfen tekrar deneyin.');
    }
    if (error.message.includes('NetworkError') || error.message.includes('fetch')) {
      throw new Error("Backend servisine bağlanılamadı. Lütfen backend'in localhost:8080'de çalıştığından emin olun.");
    }
    throw error;
  }
}

export async function getRecommendations(requestBody) {
  try {
    console.log('API Request:', requestBody); // Debug için
    
    const response = await fetchWithTimeout(API_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
        // CORS sorunlu header'ları kaldırıldı
      },
      body: JSON.stringify(requestBody)
    });

    console.log('API Response Status:', response.status); // Debug için

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Backend servisi bulunamadı. Lütfen backend'in çalıştığından emin olun.");
      } else if (response.status === 500) {
        throw new Error("Sunucu hatası oluştu. Lütfen daha sonra tekrar deneyin.");
      } else if (response.status === 400) {
        throw new Error("Geçersiz istek. Lütfen form verilerini kontrol edin.");
      } else {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
    }

    const data = await response.json();
    console.log('API Response Data:', data); // Debug için
    
    return data;
  } catch (error) {
    console.error('API Error Details:', error);
    
    // CORS veya network hatası kontrolü
    if (error.message.includes('CORS') || error.message.includes('Cross-Origin')) {
      throw new Error("CORS hatası: Backend'deki CORS ayarlarını kontrol edin.");
    }
    
    if (error.message.includes('NetworkError') || error.message.includes('fetch')) {
      throw new Error("Backend servisine bağlanılamadı. Lütfen backend'in localhost:8080'de çalıştığından emin olun.");
    }
    
    throw error;
  }
}

// Backend sağlık kontrolü için yardımcı fonksiyon
export async function checkBackendHealth() {
  try {
    console.log('Backend health check başlatılıyor...');
    
    const response = await fetchWithTimeout(`http://localhost:8080/api/recommendations/health`, {
      method: "GET",
      headers: {
        "Accept": "application/json"
      }
    });
    
    console.log('Health check response status:', response.status);
    console.log('Health check response headers:', response.headers);
    
    if (response.ok) {
      const data = await response.json();
      console.log('Backend Health Check SUCCESS:', data);
      return true;
    } else {
      console.log('Health check failed with status:', response.status);
      return false;
    }
  } catch (error) {
    console.error('Backend Health Check FAILED - Error details:', error);
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    return false;
  }
}

// ML sistem bilgilerini getiren fonksiyon
export async function getMLSystemInfo() {
  try {
    console.log('ML sistem bilgileri getiriliyor...');
    
    const response = await fetchWithTimeout(`http://localhost:8080/api/recommendations/ml/info`, {
      method: "GET",
      headers: {
        "Accept": "application/json"
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('ML System Info SUCCESS:', data);
      return data;
    } else {
      console.log('ML system info failed with status:', response.status);
      return null;
    }
  } catch (error) {
    console.error('ML System Info FAILED:', error);
    return null;
  }
}