const BASE_URL = "https://api.pexels.com/v1";

export class PexelsClient {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async request(endpoint: string) {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        Authorization: this.apiKey,
      },
    });

    if (!res.ok) {
      throw new Error("API Error");
    }

    return res.json();
  }

  search(query: string, page = 1) {
    return this.request(`/search?query=${query}&page=${page}`);
  }

  curated(page = 1) {
    return this.request(`/curated?page=${page}`);
  }

  getPhoto(id: number) {
    return this.request(`/photos/${id}`);
  }
}